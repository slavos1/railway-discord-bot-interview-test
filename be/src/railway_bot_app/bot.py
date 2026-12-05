from os import getenv

import hikari
from httpx import AsyncClient
from loguru import logger

from .api import Message

RESPOND_TO_MENTION = True
ALWAYS_RESPOND = True
API_POST = getenv("RDB_API_ROOT") + "/item"

bot = hikari.GatewayBot(
    token=getenv("DISCORD_TOKEN"),
    intents=hikari.Intents.ALL_UNPRIVILEGED | hikari.Intents.MESSAGE_CONTENT,
)


@bot.listen()
async def ping(event: hikari.GuildMessageCreateEvent) -> None:
    """If a non-bot user mentions your bot, respond with 'Pong!'."""

    message = event.message
    m = message
    logger.debug(
        "got message={!r}",
        (
            m.timestamp,
            m.user_mentions,
            m.channel_id,
            m.components,
            m.content,
            m.author.global_name,
            m.type,
        ),
    )
    logger.info("updating my api")
    async with AsyncClient(headers={"Content-Type": "application/json"}) as client:
        json_message = Message(
            id=m.id,
            ts=m.timestamp,
            content=m.content,
            author=m.author.global_name or m.author.username,
            is_human=event.is_human,
        ).model_dump(mode="json")
        logger.debug("sending API message {}", json_message)
        response = await client.post(API_POST, json=json_message)
        logger.info("updated my api [{};{}]", response.status_code, response.text)

    # Do not respond to bots nor webhooks pinging us, only user accounts
    logger.info("event: is human? = {}", event.is_human)
    logger.info("event={!r}", message)
    if not event.is_human:
        return

    me = bot.get_me()

    logger.debug("mentions ids: {}, me id: {}", message.user_mentions_ids, me.id)
    if ALWAYS_RESPOND or (RESPOND_TO_MENTION and me.id in message.user_mentions_ids):
        await message.respond(
            f"""
hello there, @{message.author.global_name}, you said:
> {message.content}
""".strip()
        )


def run():
    bot.run()
