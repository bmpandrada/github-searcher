import type { GithubUser } from "../type";

type SuggestionDropdownProps = {
    sugestions: GithubUser[];
    show: boolean;
    onSelect: (username: string) => void;
}

const SuggessionDropdown = ({sugestions, show, onSelect}:SuggestionDropdownProps) => {
    if(!show || sugestions.length === 0) return null;
    return ( 
         <ul className="suggestions">
            {sugestions.map((user: GithubUser)=> (
                <li key={user.login} onClick={()=>{
                    onSelect(user.login);
                }}>
                    <img 
                        src={user.avatar_url} 
                        alt={user.login} 
                        className="avatar-xs"/>
                    {user.login}
                </li>
            ))}
        </ul>
     );
}
 
export default SuggessionDropdown;