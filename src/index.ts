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
    app.event("member_joined_channel", async ({event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const RESULT = await say(`HI <@${event.user}>,\nWelcome to my channeL!!!`);
            app.client.reactions.add( {'channel': process.env.CHANNEL_ID, 'name': "fire", 'timestamp': RESULT.ts!} );
        }
    });

    app.message(':wave:', async ({ message, say }) => {
        await say(`:wave:`)
    })
    
    await app.start(process.env.PORT || 3000);
    app.logger.info("Your Slack bot is running! (Better go catch it)");
})();
