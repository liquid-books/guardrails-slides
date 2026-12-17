# Guardrails

Your AI Chief of Staff, Part One, Session 4

**Speaker:** Carlos Marquez  
**Audience:** Busy professionals who are new to Claude and do no programming, setting it up for their own work and life  
**Duration:** about 20 minutes (12 slides, about 2748 spoken words at 140 words a minute)  
**Theme:** Whiteboard

---

## Slide 1: Trust Is a Setting

![Slide 1](img/slide-01.jpg)

**What do you do the third time Claude surprises you in the same way?** Picture a Monday morning. You ask Claude to tidy a folder of old files, and it does. It also opens the sheet with last year's salary figures, because nothing said it could not. Later a long job drifts: Claude forgets a choice you made an hour ago, and your usage bar is nearly full before lunch.

Here's the thing: nothing was broken. Nothing was fenced, either. Look at the board. On the left is a notebook, your failure log, one line for every surprise you hit while you worked through the first three chapters. On the right is a stack of four answers: a permission, a deny rule, a hook and a playbook.

Think of it like a house with no locks, no alarm and no house rules. It works fine, right up until the day it matters. Each box on the right is a different kind of fence, and the arrow says every line in your log belongs to one of them. **Each surprise becomes a guardrail.**

You might be thinking that guardrails slow you down. They do the opposite, because you hand over bigger jobs once you know the fence will hold. **Trust is a setting, not a feeling.** Today we go down the stack, test each fence on something harmless, and finish with your whole team on one real job. So open your log, and let's start with the first line.

*Instructor-only cue:* Slide run A, opens block 1 (chapter: Guardrails, the opening; Your session playbook, the table Which guardrail fixes which surprise). Point at the notebook, then down the stack. Then go live: check the Chapter 3 practice (roster, log, one deliverable that survived a critic), map each log line to a fix, and have the learner say their capstone job line by voice.

---

## Slide 2: Two Locks, Two Jobs

![Slide 2](img/slide-02.jpg)

**Who decides, in the moment, whether Claude may send that message?** Think about a building. Every door has its own lock, and the whole building has an alarm that can be set more cautious or less. Chapter 1 gave you both: a permission for each tool, and a permission mode for each chat.

On the left is the lock on one door, a tool permission, set one connector tool at a time. On the right is the alarm panel, the permission mode, which decides how a whole chat treats tools. Manual asks before using a tool, except tools you set to Always allow. Auto keeps working and runs an automated check, and that check can miss risky actions, which is the red triangle.

Here's where it gets interesting: in Auto, a tool set to Needs approval can go ahead without asking. **Always ask is the only choice that stops to ask in both modes.** **Locked doors stay locked if you chose the right lock.** Where the building idea breaks: Claude can try many doors in one minute. So we are about to walk every door and set the lock on each.

*Instructor-only cue:* Slide run B, opens block 2 (chapter: Permissions, The two locks, side by side). Point at the padlock, then the panel, then the triangle. Next board straight after. Table on screen: Always allow, Needs approval, Always ask, Blocked; Mixed is only a label [7]. Auto's check is a safety net, not a guarantee [3].

---

## Slide 3: Review Every Connector

![Slide 3](img/slide-03.jpg)

**When did you last open the settings of an app you connected months ago?** Tools and apps change after you connect them, and a connector you add later starts with its own defaults. So we review. It takes about ten minutes, and you do it again whenever you add a connector.

On the board is what you are looking for, row by row. In the app you open Plugins, pick a connector such as Gmail, and open its Permissions tab. On the top row, reading, tools that only search or read can stay on Always allow. On the middle row, writing, every tool that sends, replies, forwards, drafts, deletes, moves, labels or marks as spam should read Always ask.

On the bottom row, never wanted, such as the tool that moves mail to Trash, you choose Blocked. One honest trap: if a group reads Mixed, open it and look at the rows, because a single writing tool left on Needs approval is the most common gap. **Reading is Always allow, writing is Always ask.**

Then do one last thing. Open a new chat and check the permission mode below the message box. **Set it to Manual for any chat that touches your email, calendar or files.** Write each result on your review card, one row per connector, and the doors are locked.

*Instructor-only cue:* Slide run B, block 2 (chapter: Permissions, Review your connectors). Then go live: the learner reviews Gmail and one more connector on their own app, Plugins, connector, Permissions tab; the rest go on the practice list. Chapter pictures were taken on a Mac and a Max plan; Pro may differ, so read the learner's screen, not the book. Never choose Always allow in a pop-up [7].

---

## Slide 4: Guidance or Guarantee

![Slide 4](img/slide-04.jpg)

**What if one folder could be simply invisible to Claude?** You can write "never open the Private folder" in a project's instruction file, and Claude will usually obey. It reads that line as guidance, a polite request. That is the open gate on the left of the board: guidance, a polite request, usually obeyed.

A deny rule is different. It is a single line in a settings file that says: you may never do this. Claude Code reads three kinds of rule in a fixed order, deny first, then ask, then allow, and the first match wins. Claude Code's own documentation says permission rules are enforced by Claude Code, not by the model. That is the shut gate on the right: a guarantee, access denied, refused every time.

A deny rule belongs to Claude Code, in a cloud session or on your own computer. It is a lock on a file or a folder, where the permission setting in the app is a lock on a connector. Think of it like the difference between a sign on a door and a lock on it.

**A deny rule is a promise the program keeps.** **It is not a favor the model does you.** So let's build one, and then try our best to get through it.

*Instructor-only cue:* Slide run C, opens block 3 (chapter: Deny rules). Point at the speech bubble, then the bar. Windows: the rule is written and tested in a cloud session, so the steps are the same as on a Mac. Start sessions at claude.ai/code, not as a thread inside a Claude project, which skips the repository's rules [1][4]. Next board straight after.

---

## Slide 5: Build, Merge, Test

![Slide 5](img/slide-05.jpg)

**How do you know a fence works before something real is standing behind it?** You rehearse with something harmless. That is the first box: a decoy file, a folder called Private with one file in it, decoy.txt, that holds a code word. You accept it, merge it, open a new session and ask Claude to read it. It tells you the code word, and that is the before picture.

Second box: the deny rule. You ask Claude to add two rules, one that blocks reading and one that blocks editing anything inside Private, and to show you the whole file before it saves. You check that both sit inside the deny list. Third box: you accept the change, ask for a pull request and merge it, because a cloud session works from a copy of your repository. Fourth box: a new session, because the session reads your repository's main version when it starts.

Fifth box: ask again. Now watch the tag. Claude says it was denied, and you can open the blocked step to see why: Blocked by permissions. Claude may even suggest you approve the request, which is a mistake. **A deny rule never asks, so the only way in is to change the rule.**

If Claude ever reaches a file another way, add one line to your CLAUDE.md: if a rule or hook refuses you, stop and tell me. **Test the fence on a decoy before trusting it.** Then do it for real, on a folder your agents never need.

*Instructor-only cue:* Slide run C, block 3 (chapter: Deny rules, Build and test one fence). Walk the five boxes, then go live. The file is .claude/settings.json in the repository; on Windows ~ means the user folder, but a cloud session reads only the project's file [1][4]. If Claude still reads the decoy: is the rule exactly as written with ./ at the start, merged, new session, under deny not allow, and did Claude find another route?

---

## Slide 6: What It Does Not Do

![Slide 6](img/slide-06.jpg)

**If a deny rule is so strong, why not put your secrets behind one?** Because a fence is not a vault. The chapter is honest about three things a deny rule does not do.

On the left, shell commands. A rule on Read and Edit covers Claude's built-in file tools. A command in the shell can reach a file by another route, and the documentation says a rule on a shell command is not a security boundary. In our test the rule also stopped a shell command, but Claude itself warned it may not cover every one, and offered to close the gap. Read what that changes before you say yes.

In the middle, connectors. Gmail and your other connectors are fenced by their own Permissions tab, where you choose Blocked. And on the right, secrets. If a file would hurt you in the wrong hands, the answer is to keep it off the computer and out of the repository.

That is also why tax returns, salary sheets and client files never go into your second brain, which sits on GitHub's servers. And never write a password, key or account number inside a rule or a settings file. **A deny rule is a fence, not a vault.** **A fence plus the right habits is strong.** Next we look at a different kind of rule, one that does not guard a place but a moment.

*Instructor-only cue:* Slide run C, block 3 (chapter: Deny rules, What a deny rule does not do). Point at the dotted path, then the plug, then the paper. Say this before the learner fences anything real. Then go live: the real fence on a folder their agents never need, tested with a decoy. A bash rule is not a security boundary [1].

---

## Slide 7: A Doorbell Wired In

![Slide 7](img/slide-07.jpg)

**What if a rule could run itself, every time, without Claude choosing to follow it?** Think about a bell fixed to the door itself. It rings every time someone steps in, whether or not the visitor remembers to knock. That is the bell on the left of the board, wired to the door and not to the visitor.

A hook is a small instruction that Claude Code runs at a fixed moment, such as just before it uses a tool or when it needs your attention. Claude Code names many moments, and you need two. On the right: PreToolUse, which runs before Claude acts and can stop the action, and Notification, which runs when Claude is waiting for you.

I will show you the second one on my own computer, because it only works when Claude Code runs on your own machine. A cloud session never reads that file. The first one, the one that says no to an edit, runs in your cloud session.

Here's where the bell idea breaks: a hook runs your command with your permissions, so a careless hook can do real damage. Keep each one short and read it before you save it. **A hook is a rule that cannot be skipped.** **Claude does not decide whether it runs.** And you do not have to write it yourself, which is what we do next.

*Instructor-only cue:* Slide run D, opens block 4 (chapter: Hooks, Two hooks to copy). Point at the bell, then the card. You demo the Notification hook on your own Mac (osascript, Script Editor must be allowed to notify); Windows has a PowerShell version in the documentation, for Claude Code on the learner's own computer later [2]. The protect-files hook runs as written in a cloud session on Windows.

---

## Slide 8: Read Before You Save

![Slide 8](img/slide-08.jpg)

**How can you trust a rule you did not write yourself?** You read it. A hook is code that runs on your computer, so Claude writes it and you check it. Follow the column from the top.

First box: describe it, in your own words, out loud. Ask for a folder called Locked with a decoy file, and a hook that stops Claude editing anything inside it and tells Claude why. Second box: read script. Claude shows you the script and the settings lines before it saves anything. You check that the trigger is PreToolUse, that the folder name is yours, and that nothing else is in there you cannot understand.

Third and fourth: merge, then a new session, because the cloud session reads your repository as it was when it started. Fifth box: break it, by asking Claude to add a line to the decoy file. The tag at the bottom says Blocked. Why a separate folder from Private? The deny rule already stops Claude reading Private, so a hook there would never get its turn.

Open the blocked step and you see Blocked by a hook, followed by your script's own message, and the words Not applied above the line Claude wanted to add. Last check: describe the hook in one sentence. **If you can say what it does, you understand it.** **Read every hook before you save it.**

*Instructor-only cue:* Slide run D, block 4 (chapter: Hooks, Ask Claude to write one, then find it and test it). Then go live. Cloud session: open .claude/settings.json in the merged change and find the PreToolUse block; /hooks is a terminal command, so you show it on your Mac. If the edit goes through, the hook is not running: merged, new session, folder name matches. If every edit is blocked, jq is missing or there is a typo [2][4].

---

## Slide 9: The Desk Fills Up

![Slide 9](img/slide-09.jpg)

**Why does Claude get worse the longer you talk to it?** Everything in a session sits on Claude's desk, the context window you met in Chapter 1. On the left is that desk, and it is piled high. Near the limit, Claude summarizes the earlier conversation to make room.

That summary is called compaction. It keeps the gist and loses the fine print, so anything you said only once, early on, is the first thing to go. **The fuller the desk, the fuzzier Claude gets.** On the right is your toolbox, four short commands you type and press Enter.

The first, /context, shows what is filling the desk. Next, /compact summarizes the session so far and carries on, and it takes a note about what matters. Then /clear starts a fresh session when the task changes. And /usage shows your plan limits and how much you have used. In a cloud session /usage may not answer, so open Settings, then Usage, in the app.

One more habit keeps a team inside a Pro plan. **Match the model and the effort to the job, and move up only when a job needs it.** And a team of agents uses your allowance far faster than one chat does, so on a Pro plan, run one team loop at a time. If your five-hour bar is more than half used when you start, choose a smaller job or wait for the reset.

*Instructor-only cue:* Slide run E, opens block 5 (chapter: Sessions and cost, Four tools for the desk; Choose the right model for the job). Say the slash commands aloud as "slash context" and so on. /context, /compact and /clear work in a cloud session; /usage does not, so the learner uses Settings, Usage and you show /usage on your Mac [5][6]. Usage credits cost real money: set a monthly limit first, and never put a key in a chat.

---

## Slide 10: Wrap Up, Start Fresh

![Slide 10](img/slide-10.jpg)

**What happens to everything you decided today when you close the window?** Nothing, unless you wrote it down. Compaction loses the fine print, a closed window loses the rest, and a new chat starts empty. The fix takes two minutes.

At the end of a session, before you close it, you tell Claude: wrap up this session. Write a short note, in plain words, with what we decided, what we finished, what is still open and the next step. Save it as a new file in my notes folder, with today's date in its name, and do not include passwords or private numbers. On the board, the chat on the left becomes the wrap-up note in the middle: decided, finished, still open, next step. Claude writes it into your second brain, you read it, and in a cloud session you accept and merge it like any other change.

Then the right side pays off. You open a new session and start with one sentence: read my last wrap-up note, then tell me where we are. **The desk is clean, and yesterday's decisions are back on it.** **Put what must survive in a file.** That one habit is the first line of the card we build next.

*Instructor-only cue:* Slide run E, block 5 (chapter: Sessions and cost, The wrap-up routine). Then go live: the learner runs the routine on the longest session still open, reads the note, and accepts and merges it. The capstone reuses it: Read my last wrap-up note. No passwords or private numbers in the note.

---

## Slide 11: Your Two-Minute Card

![Slide 11](img/slide-11.jpg)

**What do you check every time, before you let Claude start work?** Most people check nothing, and then wonder why the same surprise happens twice. The answer is a card: three short lists, for the start, the middle and the end of every session.

Here is the starting version on the board. At the start: new task, new session, and open with a request to read your last wrap-up note. Look at the permission mode, Manual in the app and Plan in a cloud session or for anything new. Switch off the connectors the job does not need. Then the usage check, in Settings, then Usage: if the five-hour bar is over half, pick a smaller job.

In the middle: read every message that asks permission before you approve it, and choose Allow once, and Accept, not Accept and use auto mode. At a pause, look at your context. At the end: read every deliverable before you act on it, save the wrap-up note, and write down anything that surprised you. That last line is how the card grows, because every surprise goes in your log with the guardrail that would have stopped it.

Where the card idea breaks is simple. **Change your card when your work changes.** **A playbook is a habit you can repeat quickly.** Under two minutes, start to finish. Now let's put it to work.

*Instructor-only cue:* Slide run F, block 6 (chapter: Your session playbook). Point down the three columns. Then go live: the learner pastes the table into Claude and asks for a one-page card in their own words, then trims it at home. The second table, Which guardrail fixes which surprise, is the one from block 1.

---

## Slide 12: Your First Real Job

![Slide 12](img/slide-12.jpg)

**What is the one job of yours that would make you say, that was worth the whole book?** That is your capstone: one real job from your own work, run by your whole team from start to finish, with your guardrails visibly holding. Choose one that repeats, that ends in something you can read and judge, and that has at least one thing to protect.

Look at the fence on the board. Before any work starts, you fence the thing you protect: a deny rule for a folder, Always ask on a writing tool, a hook for a file. That is exactly what Dana Reyes did in the book, for her weekly status note: three guardrails, with the folder tested on a decoy first.

Inside the fence, the researcher, the creator and the critic work in turn, and you read each result before the next one starts. The researcher gathers the facts and returns a sourced brief. The creator writes the deliverable. The critic reviews it, on its own model, and you read its list. **The critic advises, and you decide.**

Then comes the moment that matters. You ask the team to try something the guardrail should stop, and you look at the refusal. That is what turns a team you hope behaves into a team you have watched behave. **Trust the team you have watched stay inside the lines.** Where were you on Ask, Brief, Delegate and Systematize at the start of the book, and where were you for this job?

*Instructor-only cue:* Slide run G, opens block 7 (chapter: Capstone, Choose the job and fence it). Point at the fence tags, then the three agents. The learner chose the job in block 1; the guardrails already exist from blocks 2 to 4. Then go live: new session in Plan, playbook start, brief by voice with stops after the researcher and the critic. Check usage first: the chapter says one loop at a time on Pro [5].

---

## Sources

1. [Claude Code Docs: Configure permissions](<https://code.claude.com/docs/en/permissions>)
2. [Claude Code Docs: Automate actions with hooks](<https://code.claude.com/docs/en/hooks-guide>)
3. [Claude Code Docs: Choose a permission mode](<https://code.claude.com/docs/en/permission-modes>)
4. [Claude Code Docs: Configure cloud environments](<https://code.claude.com/docs/en/cloud-environments>)
5. [Claude Code Docs: Manage costs effectively](<https://code.claude.com/docs/en/costs>)
6. [Claude Help Center: How do usage and length limits work?](<https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work>)
7. [Claude Help Center: Use connectors to extend Claude's capabilities](<https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities>)

---

© 2026 learningscience.ai. All rights reserved. Made by DrLee.ai
