export const fetchGithubUser = async (usename: string) => {
      const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/users/${usename}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        return data;
}

export const searchGithubUser = async (query: string) => {
      const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/search/users?q=${query}`);
        if (!res.ok) throw new Error('User not found');
        const data = await res.json();
        return data.items;
}

// check if following a user on GitHub
export const checkIfFollowingUser = async (username: string) => {
  const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
      Accept: "application/vnd.github+json",
    },
  });

  if (res.status === 204) {
    return true; // following
  } else if (res.status === 404) {
    return false; // not following
  } else {
    const errorData = await res.json().catch(() => null);
    throw new Error(errorData?.message || 'Error checking following status');
  }
};


// follow a user on GitHub
export const followGithubUser = async (username: string) => {
  const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`, {
    method: 'PUT',
     headers: {
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
      Accept: "application/vnd.github+json",
      'Content-type': 'application/json',
    },
  })
  if(!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData?.message || 'Failed to follow user');
  }

  return true;
};

// unfollow a user on GitHub
export const unfollowGithubUser = async (username: string) => {
  const res = await fetch(`${import.meta.env.VITE_GITHUB_API_URL}/user/following/${username}`, {
    method: 'DELETE',
     headers: {
      Authorization: `Bearer ${import.meta.env.VITE_GITHUB_API_TOKEN}`,
      Accept: "application/vnd.github+json",
      'Content-type': 'application/json',
    },
  })
  if(!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData?.message || 'Failed to unfollow user');
  }

  return true;
};