import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token || !signingSecret) {
    throw new Error('Missing SLACK_BOT_TOKEN or SLACK_SIGNING_SECRET');
}

const app = new App({
    token,
    signingSecret,
});

(async () => {
    app.event("member_joined_channel", async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`HI <@${event.user}>,\nWelcome to my channeL!!!`)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info("Your Slack bot is running! (Better go catch it)");
})();
