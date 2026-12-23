#!/usr/bin/env bash
# Kafe odamlarining kiyimi (assets/kafe/): mavjud modellar rasmiga oshpaz xalati va fartuk kiydiriladi.
# manba/hokim ichida: bash ichki/kafe-kiyim.sh [chiqish papkasi]
set -e
CH=${1:-assets/kafe}; T=$(mktemp -d); mkdir -p "$CH"
for m in opa qiz yigit; do node ichki/odam-nuqta.mjs assets/shahar/odam.bin $m $T/$m.json; done
for m in dehqon usta; do node ichki/odam-nuqta.mjs assets/savdo/savdo.bin $m $T/$m.json; done
kiy() { python3 ichki/kiyim.py "assets/$1.webp" "$CH/$2.webp" "$T/$3.json" "$4"; }
kiy shahar/o_opa    oshpaz  opa    '{"romol":[244,242,236],"xalat":[240,240,236],"fartuk":{"rang":[196,120,70]}}'
kiy savdo/o_dehqon  oshpaz2 dehqon '{"xalat":[240,240,236],"fartuk":{"rang":[58,78,102]}}'
kiy savdo/o_usta    oshpaz3 usta   '{"xalat":[44,44,48],"fartuk":{"rang":[128,122,112]}}'
kiy shahar/o_qiz    ofits   qiz    '{"xalat":[240,236,226],"fartuk":{"rang":[176,92,52]}}'
kiy shahar/o_yigit  ofits2  yigit  '{"xalat":[240,236,226],"fartuk":{"rang":[176,92,52]}}'
rm -rf "$T"
