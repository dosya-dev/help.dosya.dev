---
{
  "articleId": "hc-file-comments",
  "locale": "en",
  "revision": 2,
  "title": "Commenting on a file and managing replies",
  "summary": "Open a file conversation, post and reply to feedback, and understand who can read, edit or delete each comment.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verified the current English file conversation page, web/API source and focused comment tests on 2026-10-12, then rechecked the send keys, reply controls and comment permissions on 2026-11-10 against apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx and apps/api/src/pages/api/comments/[id].ts. Screenshots use an isolated local owner workspace with controlled current-API fixtures and fictional people and comments. The review confirmed chronological threads, replies, 5,000-character validation, author-only editing, author/admin/owner deletion through the API, edited labels, target visibility and folder-lock gates for reading and posting, and plain-text rendering. Production notifications and multi-user timing were not exercised.",
  "related": ["hc-lock-hide", "hc-version-history", "hc-organize-files", "hc-contact-support"],
  "keywords": ["file comments", "reply to comment", "edit comment", "delete comment", "file feedback", "comment thread", "who can see comments"]
}
---
Open a file's **Comments** action to start a workspace conversation about that file. Comments appear in chronological order, replies quote the comment they answer, and your own messages provide edit and delete controls.

File comments are visible to workspace members who can access the underlying item. They are separate from questions and replies on public Help Center articles.

## Before you start

- Select the workspace that contains the file and confirm your role can access **Files**.
- The file must be visible within your permitted folder tree. Hidden-item and locked-folder rules also protect its conversation.
- Use comments for feedback about the file. Do not paste passwords, private sharing URLs, API keys or other secrets.
- A comment can contain up to 5,000 characters. The composer shows a counter when you approach that limit.

## Steps: open the file conversation

1. Open **Files** and find the intended file.
2. Open its menu and choose **Comments**. A comment-count badge can also open the conversation when the file already has messages.
3. Check the file name at the top of the page. On larger screens, the right panel also shows file details and preview or download actions.
4. Read the thread before adding feedback. Messages are grouped by date and author, with the oldest first.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Dosya file conversation for the fictional Launch review PDF, showing four comments, quoted replies and the file details panel." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>The conversation stays attached to the file. Quoted reply blocks preserve the relationship between a response and its parent comment. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Post a comment or reply

1. Enter a short, actionable note in **Write a message…**.
2. Select the send button or press **Enter**. Press **Shift+Enter** to start a new line. While an input method is composing text, or the mention list is open, **Enter** confirms that choice instead of sending.
3. To answer a particular comment, point to its message and choose **Reply**. In the file preview's comment panel, **Reply** appears only on top-level comments.
4. Check the **Replying to** bar above the composer. On the comments page it shows the author and a preview of the comment you selected. The preview panel shows the author's name only.
5. Write and send the response. Use the close control in the reply bar, or **Cancel** in the preview panel, if you want to return to an ordinary top-level comment.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="Dosya comment conversation with a Replying to Maya Chen bar above the message composer." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Confirm the reply bar names the intended person before sending. The finished reply includes a short quote of its parent comment. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Edit or delete a comment

1. Point to one of your own message bubbles.
2. Choose **Edit**, update the text, then choose **Save**. The thread marks the message **edited**.
3. Choose **Delete** when your own comment should be removed.
4. The comments page and the preview panel show **Edit** and **Delete** only on your own comments. Workspace owners and admins can also delete another person's comment through a direct `DELETE /api/comments/{id}` API request, but neither screen offers a control for it. Other members cannot edit or delete someone else's text.
5. Review replies before deleting a parent. Deleting a comment also removes replies attached to it.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="Dosya file conversation with Reply, Edit and Delete controls visible beside the signed-in user's fictional comment." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>On the comments page, every visible comment can be replied to. Edit and Delete appear only on your own messages. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Open full-size screenshot</a>.</figcaption>
</figure>

## Visibility and permission limits

Reading and posting comments follow the underlying file or folder's workspace access. A member must still belong to the workspace, have access to Files, remain within any folder confinement and pass the item's hidden and parent-folder lock checks.

Changing a comment you already wrote uses its own rule: you must be its author and still a member of the workspace. A member who was later confined or locked out can still correct or delete their own words, but adding a new mention repeats the full access checks. An owner or admin deleting another person's comment needs only that workspace role.

A file's own password lock does not turn comments into a public discussion. Comments remain an authenticated workspace feature. Public share recipients do not receive this workspace conversation through the sharing link.

Comment text is displayed as plain text with line breaks. A URL typed into a comment is not a privileged sharing mechanism and does not change access to its destination.

## Expected result

The new message appears in the selected file's conversation. Replies identify their parent, edits carry an **edited** label, and **Edit** and **Delete** appear only on your own messages. Other permitted members see the same thread after it refreshes.

## Troubleshooting

**Comments is missing.** Confirm you are in the live Files view and your role can access Files. Open the file menu or its comment-count badge.

**The thread says the file cannot be found.** The file may have moved outside your permitted folder tree, become hidden from you or been removed. Ask the file owner to confirm its current location and visibility.

**The thread reports a locked folder.** Unlock the protected parent folder, then reopen the conversation. A thread can contain details about the file, so the parent-folder gate applies to comments too.

**Edit or Delete is absent.** Both controls appear only on your own comments. Deleting another person's message requires owner or admin authority and a direct API request.

**A long comment will not send.** Reduce it to 5,000 characters or fewer. Attach detailed work in the file itself and use the comment to explain the requested action.

**A message did not appear.** Check the connection, reload the thread and avoid submitting the same text repeatedly until you know whether the first request succeeded.

## Frequently asked questions

### Can I edit or delete my own comment?

Yes. Point to your message to reveal **Edit** and **Delete**. An edited message is labelled, and deleting a parent removes its replies.

### Who can see a file comment?

Workspace members who can access the underlying item can read its thread. Hidden items, folder confinement and locked parent folders can remove access.

### Are Help Center questions part of this thread?

No. File comments are workspace collaboration content. Help Center questions are a separate, moderated support surface.

## Related guides

- [Locking or hiding a file and understanding access](/files/lock-and-hide)
- [Using version history and restoring an earlier version](/files/version-history)
- [Organizing files with folders, favourites and groups](/files/organize-files)
- [Contacting support with useful information](/troubleshooting/contact-support)
