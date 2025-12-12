import { Octokit } from "octokit";

import dotenv from "dotenv";
dotenv.config();

const octokit = new Octokit({
    auth: process.env.TOKEN,
});

export async function fetchRepos() {
    const data = await octokit.request("GET /users/{owner}/repos", {
        owner: "im-the-g00se",
    });
    return data.data
    .map(handleRepo);
}

async function handleRepo(repo) {
    try {
        const baseInfo = {
            name: repo.name,
            topics: repo.topics.filter((elem) => elem !== "mini-project"),
            isMiniProj: repo.topics.includes("mini-project"),
        };
        const readme = await octokit.request(
            "GET /users/{owner}/{repo}/contents/portfolio_info",
            {
                owner: "im-the-g00se",
                repo: repo.name,
            }
        );
        // const decodedReadme = Buffer.from(readme.content, "base64").toString(
        //     "utf8"
        // );
        return {
            ...baseInfo,
            readme: readme,
        };
    } catch {
        console.log("Couldn't get additional information from readme");
        return undefined;
    }
}
