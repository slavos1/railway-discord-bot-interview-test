#SHELL
# for Railpack deploy
# needs RDB_API_ROOT="http://<host>:9999/api" and DISCORD_TOKEN set

# respect lock file, do not attempt to compile Python from source
export MISE_PYTHON_COMPILE=false

exec mise -E prod run //be:bot
