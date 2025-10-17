import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import UserCard from "./UserCard";
import { fetchGithubUser, searchGithubUser } from "../api/github";
import RecentSearches from "./RecentSearches";
import { useDebounce } from 'use-debounce';
import SuggessionDropdown from "./SuggestionDropdown";

const UserSearch = () => {
    const [username, setUsername] = useState('');
    const [submittedUsername, setSubmittedUsername] = useState('');
    const [recentUsers, setRecentUsers] = useState<string[]>(()=> {
        const stored = localStorage.getItem('recentUsers');
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(()=> {
        localStorage.setItem('recentUsers', JSON.stringify(recentUsers))
    },[recentUsers]);

    const [debounceUsername] = useDebounce(username, 300);
    const [showSuggestions, setShowSuggestions] = useState(false);

    //query for fetching user data
    const { isLoading, isError, error, data, refetch } = useQuery({
        queryKey: ['users', submittedUsername],
        queryFn: async () => fetchGithubUser(submittedUsername),
            enabled: !!submittedUsername, 
    });

    // query for fetching suggestions
     const { data: sugestions } = useQuery({
        queryKey: ['github-user-suggestions', debounceUsername],
        queryFn: async () => searchGithubUser(debounceUsername),
            enabled: debounceUsername.length > 1, 
    });

    const handleSubmit=(e:React.FormEvent<HTMLFormElement>)=> {
        e.preventDefault();
        const trimmed = username.trim();
        if(!trimmed) return;
        setSubmittedUsername(trimmed);
        setUsername('');
        setRecentUsers((prev)=> {
            const updated = [trimmed, ...prev.filter((user)=> user !== trimmed)];
            return updated.slice(0,5);
        })

    }
  
    return ( <>
        <form onSubmit={handleSubmit} className="form">
            <div className="dropdown-wrapper">
            <input 
                type="text"
                placeholder="Enter Github Username..." 
                value={username}
                onChange={(e)=>{
                    const val = e.target.value;
                    setUsername(val); 
                    setShowSuggestions(val.trim().length > 1);
                    }}/>
            </div>

            {showSuggestions && sugestions?.length > 0 && (
                <SuggessionDropdown 
                    sugestions={sugestions} 
                    
                    show={showSuggestions} 
                    
                    onSelect={(selected)=>{
                    setUsername(selected);
                    setShowSuggestions(false);
                    if(submittedUsername !== selected){
                        setSubmittedUsername(selected);
                    }else{
                        refetch();
                    }
                    setRecentUsers((prev)=> {
                        const updated = [selected, ...prev.filter((user)=> user !== selected)];
                        return updated.slice(0,5);
                    })
                }
                } />
            )}

            <button type="submit">
                Search
            </button>
        </form>
        {isLoading && <p className="status">Loading...</p>}
        {isError && <p className="status error">{error.message}</p>}
        {data && (
            <UserCard user={data} />    
        )}

        { recentUsers.length > 0 && (
            <RecentSearches users={recentUsers} onSelect={(username)=>{
                setSubmittedUsername(username);
                setUsername(username);
            }} />)
            }

    </> );
}
 
export default UserSearch;