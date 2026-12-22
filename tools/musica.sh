#!/bin/zsh
# toda la música medida en cuatro procesos a la vez
cd "${0:h}/.."; for i in 0 1 2 3; do node tools/musica.mjs $i/4 "$@" & done; wait
