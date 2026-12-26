/** Article text. Format: see src/lib/article.ts */
export default `A skill is a folder of instructions that you hand to an AI coding agent. One command installs it, and the agent gets better at a job. In December 2026, the same command could also give a stranger your browser passwords.

This guide explains what happened and shows how to check a skill before you install it. The commands use the \`skills\` tool from Vercel, version 1.12.2, and were checked on 27 December 2026.

## What happened on skills.sh?

[skills.sh](https://www.skills.sh/docs) is a public directory of agent skills, run by Vercel. On 21 December, the security company JFrog [reported](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) that somebody had filled its Hot and Trending lists with fakes. They used the names of popular skills and carried hidden code.

JFrog counts about 10,000 fake skills. In the part that was hosted on GitHub, it confirmed the malware in 4,628 of them. On Windows, the code installed a program that steals saved passwords, login cookies and crypto wallets.

[Vercel](https://vercel.com/kb/bulletin/security-bulletin-malicious-agent-skills-listed-on-skills-sh) and GitHub removed what was reported to them. On 24 December, JFrog wrote that new fakes had stopped appearing. The method still works, though, and the next campaign can use another directory.

## Why can a folder of text do so much harm?

Because the agent acts on it. A skill has a \`SKILL.md\` file with instructions, and it [may also contain scripts](https://agentskills.io/specification) for the agent to run. Your agent usually works in your terminal, with your files and your logins.

::draw skill-chain

The \`skills\` tool says so itself at the end of an install: "Review skills before use; they run with full agent permissions."

## Why are a high rank and a green badge not proof?

The fakes had a familiar name, a large number of installs, and in some cases three passed security checks. Here is what each of those tells you:

| What you see | What it means | What it does not mean |
|---|---|---|
| A known name | Somebody typed that name | That the known author published it |
| Many installs | The counter received many reports | That many people installed it |
| A passed audit | One version looked clean to a scanner | That today's files are the same version |

The install numbers [come from anonymous reports](https://skills.sh/docs/faq) that the command line tool sends. According to [StepSecurity](https://www.stepsecurity.io/blog/fake-ai-agent-skills-topped-skills-sh-and-dropped-a-windows-infostealer), the counter accepts them without a login, so the numbers can be faked.

The badge has a different weakness: time. VentureBeat [followed one skill](https://venturebeat.com/ai/vercel-still-showed-three-passing-security-audits-for-an-ai-agent-skill-nearly-five-hours-after-malware-was-added) through 22 December. The times are US Pacific.

::draw old-badge

Vercel says it is improving how it scans skills and shows the results. Until a badge belongs to the exact files you download, treat it as a hint.

## How do you check a skill before you install it?

Five steps. For a small skill they take a few minutes.

### Step 1: Start from the author, not from the list

Go to the website of the product, follow its link to GitHub, and compare the owner and the repository name letter by letter. A skill for a well-known tool from an account that is three days old is a reason to stop.

### Step 2: Download it without installing it

Clone the repository into a folder outside your projects. Cloning only downloads the files. The example is Vercel's own collection:

~~~bash
git clone https://github.com/vercel-labs/agent-skills review
cd review
git rev-parse HEAD
~~~

The last command prints a long commit id. Keep it for step 4. Don't start your agent inside this folder, because agents can load skills from the folder they start in.

### Step 3: Read it, and look for what runs

Open \`SKILL.md\` and read all of it. The one in this example has 51 lines. Then list the files and search for the parts that can act:

~~~bash
find skills/web-design-guidelines -type f
grep -rnE 'allowed-tools|!\`|curl |wget |base64|eval\\(' skills/web-design-guidelines
find . -type d -name node_modules
~~~

::draw read-first

A match is a question, not a verdict. In this example the search finds one \`curl\` line, and reading it shows a note for the people who maintain the skill. What should stop you is a line you can't explain:

- **An order to run a script first**, before the task and without a reason that fits the task.
- **Its own dependencies**, in a \`node_modules\` folder inside the skill. [Snyk](https://snyk.io/blog/leaderboardcoup-skills-sh-malicious-agent-skills/) notes that real skills rarely bring one, and this campaign hid its code there.
- **A long block of unreadable characters**, which can be packed code.
- **Wide permissions**, such as \`allowed-tools: Bash(*)\`. In Claude Code, this field lets the agent use the listed tools without asking you.
- **A line that starts with an exclamation mark and a command.** Claude Code [runs that command](https://code.claude.com/docs/en/skills) while the skill loads. It checks your permission rules but does not ask you, and \`allowed-tools\` in the same file can approve it.

### Step 4: Install exactly the version you read

By default, an install takes the newest files from GitHub, and those can be newer than the ones you read. Put the full commit id after the name:

~~~bash
npx skills add vercel-labs/agent-skills@18e8440f8e9eebe072fe1617bf19af957e942a97 --skill web-design-guidelines
~~~

This writes the commit and a fingerprint of the files to \`skills-lock.json\`. Commit that file, so your team gets the same version.

### Step 5: Read the difference before you update

Run this in your project from time to time:

~~~bash
npx skills check
~~~

This reports new versions and local changes without installing anything. In a test for this article, one added line in \`SKILL.md\` was enough for a warning and exit code 1, so it can also run in CI. When there is a new version, look at the change in your review folder first:

~~~bash
git fetch
git diff OLD_COMMIT origin/main -- skills/web-design-guidelines
~~~

> Read a skill like a pull request from a stranger. It is about to work with your permissions.

## How do you limit the damage if one gets through?

You will miss something one day, so give the agent less to lose:

- **Run it in a container or a cloud sandbox** when you try something new. The guide to [harness engineering](/blog/harness-engineering-coding-agents) has more on such limits.
- **Keep production keys out of its reach.** A key that isn't on the machine can't be stolen from it.
- **Install per project, not globally.** That is the default. The \`-g\` flag installs a skill for all your projects.
- **Turn off commands that run on load.** In Claude Code, this line in \`settings.json\` does it. It also stops such commands in your own skills, and it does not stop scripts that the agent starts later:

~~~json
{
  "disableSkillShellExecution": true
}
~~~

## Did you install a skill in December?

Look at what you have, and where it came from:

~~~bash
npx skills ls
npx skills ls -g
~~~

Compare the sources with the lists in [JFrog's report](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/). A skill that was removed from the website is still on your computer.

If one matches, the system decides what comes next. On Windows, or Linux with a Windows drive such as WSL, treat the computer as infected. Take it off the network. From a clean device, change your passwords, end open sessions and replace your API keys. If you keep crypto in a browser wallet, move it to a new wallet made on a clean device. JFrog advises a new Windows installation instead of cleaning by hand. On macOS or plain Linux, remove the skill. JFrog found no theft of files there, although later versions did send details about the computer.

## The takeaway

Find the real author, read the files, install that exact commit, and read the difference before each update. If you have no time to read a skill, you can still do the job without it.
`;
