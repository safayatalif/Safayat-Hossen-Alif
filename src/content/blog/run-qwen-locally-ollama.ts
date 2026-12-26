/** Article text. Format: see src/lib/article.ts */
export default `Qwen is a family of AI models from Alibaba that you can download and run on your own computer. After the first download it works without internet, it has no usage bill, and your prompts stay on your machine.

This guide goes from an empty computer to a Qwen model that answers in the terminal and from your own code. It uses [Ollama](https://ollama.com/download), because that is the shortest path on Windows, macOS and Linux. Model names and sizes were checked on 23 December 2026. They change often, so look at the model page before a large download.

::draw stay-local

## Which Qwen model should you pick?

Pick by memory, not by name. A model runs fast when all of it fits in the memory of your graphics card, or in the shared memory of an Apple silicon Mac. What does not fit goes to normal RAM and the processor, which is much slower.

::draw memory-fit

The newest open model, [Qwen4-35B-A3B](https://huggingface.co/Qwen/Qwen4-35B-A3B), came out in December 2026 and is made for big machines. For a normal laptop, the small sizes of Qwen3.5 are the right place to start.

| Memory you can use | Model | Download |
|---|---|---|
| 4 GB | \`qwen3.5:2b\` | about 3 GB |
| 8 GB | \`qwen3.5:4b\` | 3.3 to 4 GB |
| 12 GB | \`qwen3.5:9b\` | 6.6 to 7.6 GB |
| 24 GB | \`qwen3.8:27b\` | 18 to 19 GB |
| 48 GB or more | \`qwen4:35b-a3b\` | 37 GB |

The download sizes come from Ollama's pages for [Qwen3.5](https://ollama.com/library/qwen3.5/tags), [Qwen3.8](https://ollama.com/library/qwen3.8/tags) and [Qwen4](https://ollama.com/library/qwen4). The first column is a rule of thumb: the size of the download plus a few gigabytes for the conversation itself. All five read text and images.

No graphics card? The 2B and 4B models also run on the processor alone. Expect to wait longer for each answer.

## Step 1: Install Ollama

You need macOS 14 or newer, Windows 10 22H2 or newer, or Linux. On Windows with an NVIDIA card, update the driver to 551.61 or newer first.

On macOS or Linux, open a terminal and run:

~~~bash
curl -fsSL https://ollama.com/install.sh | sh
~~~

On Windows, open PowerShell and run:

~~~powershell
irm https://ollama.com/install.ps1 | iex
~~~

If you would rather not run a script from the internet, the [download page](https://ollama.com/download) has a normal installer for macOS and Windows. Then check that it works:

~~~bash
ollama ls
~~~

An empty list is the right answer: Ollama is running and has no models yet. If it cannot connect on Linux, start the server with \`ollama serve\` in a second terminal.

## Step 2: Download Qwen and start a chat

These commands use the 4B model. Change the name if you picked another row in the table.

~~~bash
ollama pull qwen3.5:4b
ollama run qwen3.5:4b
~~~

The first command downloads the model. The second opens a chat. Type a question, press Enter, and type \`/bye\` when you want to leave.

Qwen3.5 can read pictures too. Put the path of the file in the question:

~~~bash
ollama run qwen3.5:4b "What does this error mean? ./screenshot.png"
~~~

### Turn thinking off for simple questions

Qwen3.5 thinks before it answers. That helps with logic and code, and it is a waste of time for a short question. Inside a chat, \`/set nothink\` turns it off and \`/set think\` turns it back on. From the terminal, use a flag:

~~~bash
ollama run qwen3.5:4b --think=false "Write a polite reply to a late invoice."
~~~

## Step 3: Check that it uses your graphics card

While the model is loaded, open a second terminal:

~~~bash
ollama ps
~~~

Look at the PROCESSOR column. "100% GPU" means the whole model is on the graphics card. "100% CPU" means the card is not used at all. A split such as "48%/52% CPU/GPU" means the model did not fit. In that case, move one row up in the table.

## Step 4: Give it more context

This is the setting that surprises people. Context is how much text the model can see at once, and Ollama sets it from your graphics memory. With less than 24 GB you get about 4,000 tokens, which is only a few pages. In a longer chat or document, the model loses part of the text.

::draw context-window

To raise it, make a file called Modelfile with two lines:

~~~text
FROM qwen3.5:4b
PARAMETER num_ctx 16384
~~~

Then create your own version of the model and use it:

~~~bash
ollama create qwen-16k -f Modelfile
ollama run qwen-16k
~~~

More context needs more memory, so run \`ollama ps\` again afterwards. For coding agents, [Ollama recommends at least 64,000 tokens](https://docs.ollama.com/context-length), which needs a stronger machine than a short chat does.

## Step 5: Use Qwen from your own code

Ollama also runs a local API on port 11434, and it understands the OpenAI format. Existing code often needs only a new address and a new model name. Install the client with \`npm install openai\`, then:

~~~ts
// ask.mts
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "http://localhost:11434/v1/",
  apiKey: "ollama", // required by the client, ignored by Ollama
});

const res = await client.chat.completions.create({
  model: "qwen3.5:4b",
  messages: [
    { role: "system", content: "Answer in one short paragraph." },
    { role: "user", content: "What is a database index?" },
  ],
});

console.log(res.choices[0].message.content);
~~~

One habit is worth keeping: before you build a feature on a small model, test it on twenty real examples from your own work. The guide to [eval-driven development](/blog/eval-driven-development-ai-agents) shows how.

## Prefer an app, or more control?

Ollama is not the only way. Two good alternatives:

- **LM Studio** is a desktop app with a chat window. Open the Discover tab, search for Qwen, download a size that fits, and load it in the Chat tab. It [needs](https://lmstudio.ai/docs/app/system-requirements) an Apple silicon Mac, or a PC where 16 GB of RAM is recommended.
- **llama.cpp** gives you the most control. Install it with \`brew install llama.cpp\` on macOS or \`winget install llama.cpp\` on Windows. After that, one command downloads the model and starts a server with a web page for chatting:

~~~bash
llama serve -hf ggml-org/Qwen3.5-4B-GGUF:Q4_K_M
~~~

## What to do when something goes wrong

- **Answers are very slow.** Run \`ollama ps\`. If part of the model is on the CPU, use a smaller model or less context.
- **It thinks for a long time before every answer.** Turn thinking off with \`/set nothink\`.
- **It forgets the start of a long text.** The context is too small. Go back to step 4.
- **The graphics card is not used.** Update the driver, restart, and read the server log. On Linux that is \`journalctl -u ollama\`.
- **The disk is full.** \`ollama ls\` shows what you have and \`ollama rm qwen3.5:4b\` deletes a model.

## Is it really private?

With a local model, yes: Ollama says it does not see your prompts or data when you run locally. Two details matter.

1. **Ollama also offers cloud models.** Those run on its servers. Set \`OLLAMA_NO_CLOUD=1\` on the machine if everything must stay local.
2. **Keep the port closed.** The API listens only on your own computer and has no password. If you open it to a network with \`OLLAMA_HOST\`, anyone who can reach it can use it, so put a login in front of it first.

> Start with the smallest model that does the job. You can always download a bigger one tomorrow.

## The takeaway

Install Ollama, pull \`qwen3.5:4b\`, and check \`ollama ps\`. If the model sits on your graphics card and the answers are good enough, you are done. If not, change one thing at a time: first the context, then the model size. A small model will still be wrong sometimes, so check facts and code before you rely on them.
`;
