import { FaGithubAlt, FaUserMinus, FaUserPlus } from "react-icons/fa6";
import type { GithubUser } from "../type";
import { useMutation, useQuery } from "@tanstack/react-query";
import { checkIfFollowingUser, followGithubUser, unfollowGithubUser } from "../api/github";
import { toast } from "sonner";

const UserCard = ({user}:{user: GithubUser}) => {
    //query to check if following user
    const { data: isFollowing, refetch } = useQuery({
        queryKey: ['follow-status', user.login],
        queryFn: () => checkIfFollowingUser(user.login),
            enabled: !!user.login 
    });


    // mutation to follow user
    const followMutaion = useMutation({
    mutationFn: ()=> followGithubUser(user.login),
    onSuccess: ()=> {
        toast.success(`You are now following ${user.login}`);
        refetch();
        },
    onError: (err)=> {
        toast.error(err.message);
    }
    });

      // mutation to follow user
    const unfollowMutaion = useMutation({
    mutationFn: ()=> unfollowGithubUser(user.login),
    onSuccess: ()=> {
        toast.success(`You are now unfollow ${user.login}`);
        refetch();
        },
    onError: (err)=> {
        toast.error(err.message);
    }
    });

    const handleFollow = () => {
        if(isFollowing) {
            unfollowMutaion.mutate();
        }else {
            followMutaion.mutate();
        }
    }

    return ( 
          <div className="user-card">
                        <img 
                            src={user.avatar_url} 
                            alt={user.name}
                            className="avatar" />
        
                        <h2>{user.name || user.login}</h2>
        
                        <p className="bio">{user.bio}</p>

                        <div className="user-card-buttons">
                            <button
                                 disabled={followMutaion.isPending || unfollowMutaion.isPending}
                                 onClick={ handleFollow } className={`follow-btn ${isFollowing ? 'following' : ''}`}>
                                 {isFollowing ? (
                                    <>
                                        <FaUserMinus className="follow-icon"/> Following
                                    </>
                                 ) : 
                                    (<>
                                        <FaUserPlus className="follow-icon"/> Follow User
                                    </>)
                                 }
                            </button>

                            <a  href={user.html_url} 
                                className="profile-btn"
                                target="_blank" rel="noopener norefe rrer">
                                <FaGithubAlt className="icon"/>View Github Profile 
                            </a>
                        </div>
        

                    </div>
     );
}
 
export default UserCard;