#SHELL
# for Railpack deploy

# respect lock file, do not attempt to compile Python from source
export MISE_PYTHON_COMPILE=false

exec mise -E prod run //be:api
