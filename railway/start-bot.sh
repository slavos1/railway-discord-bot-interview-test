#SHELL
# for Railpack deploy
# needs RDB_API_ROOT="http://<host>:9999/api" and DISCORD_TOKEN set
exec mise -E prod run //be:bot
