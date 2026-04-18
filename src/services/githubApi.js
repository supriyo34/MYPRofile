import axios from "axios";

export const getRepos = async () => {
  try {
    const res = await axios.get(
      "https://github.com/supriyo34/MYPRofile"
    );

    return res.data.filter(repo => !repo.fork);
  } catch (error) {
    console.error(error);
    return [];
  }
};