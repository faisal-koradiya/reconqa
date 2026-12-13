# User manual: Webhooks of a repository

## 1. Where to find webhooks

1.1 Webhooks are set up per repository. Open the repository, click **Settings** and then **Webhooks** in the left menu.

1.2 The page begins with the text "Webhooks automatically make HTTP POST requests to a server when certain Gitea events trigger. Read more in the webhooks guide." and has an **Add Webhook** button.

1.3 In the list every webhook is shown by its name and its URL. A webhook that has no name is shown as "Unnamed Webhook".

## 2. Adding a webhook

2.1 Click **Add Webhook** and choose one of the types: Gitea, Gogs, Slack, Discord, DingTalk, Telegram, Microsoft Teams, Feishu / Lark Suite, Matrix, WeCom (Wechat Work) or Packagist.

2.2 For a Gitea webhook, type the address of your server in **Target URL**. The browser will not let you save the form while this field is empty.

2.3 The **Active** box is not ticked when you open a new Gitea webhook form. Tick it to switch the webhook on.

2.4 The **HTTP Method** is GET by default. You can change it to POST in the list.

2.5 The **Branch filter** limits push, branch creation and branch deletion events to branches or tags that match a glob pattern. If it is empty or *, events for all branches and tags are reported. A pattern that cannot be read is refused with an error and the webhook is not saved.

## 3. Choosing events

3.1 Under **Trigger On:** you can choose **Push Events**, **All Events** or **Custom Events…**.

3.2 When you choose **Custom Events…**, the events appear in groups. All event boxes are ticked at first, so untick the ones you do not need.

3.3 The groups are Repository Events, Issue Events, Pull Request Events and Workflow Events.

## 4. Changing and testing a webhook

4.1 Click the name of a webhook to open its page. The buttons are **Update Webhook**, **Remove Webhook** and **Test Delivery**.

4.2 After you press **Update Webhook** you stay on the same page and the message "The webhook has been updated." is shown.

4.3 Below the form the heading **Recent Deliveries** lists the last deliveries of the webhook.

## 5. Removing a webhook

5.1 In the list, click the red trash icon of the webhook. A dialog asks "Removing a webhook deletes its settings and delivery history. Continue?" and you confirm with **Confirm**.

5.2 After that the message "The webhook has been removed." is shown and the webhook is no longer in the list.
