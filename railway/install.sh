#SHELL

# respect lock file, do not attempt to compile Python from source
set -x
MISE_PYTHON_COMPILE=false mise -E prod install --locked --monorepo
