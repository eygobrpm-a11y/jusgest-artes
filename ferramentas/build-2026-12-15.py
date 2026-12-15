#!/usr/bin/env python3
"""Pauta de terça, 15/12/2026.
feed-1 (9h): Lei da Dosimetria, julgamento no STF termina hoje (G1 15/12/2026), modelo B, foto Antonio Augusto/STF."""
import os,sys,importlib.util
H=os.path.dirname(os.path.abspath(__file__))
def load(n,f):
    s=importlib.util.spec_from_file_location(n,H+'/'+f);m=importlib.util.module_from_spec(s);s.loader.exec_module(m);return m
b9=load('b9','build-2026-12-09.py')
OUT=os.path.abspath(H+'/../2026-12-15')+'/';b9.OUT=OUT
J={
'1':('feed-1-dosimetria-termina-hoje.jpg','B',H+'/real/stf-moraes-antonioaugusto-g1.jpg','Foto: Antonio Augusto/STF','STF · Lei da Dosimetria','Lei da Dosimetria: o julgamento termina *hoje*. E depois?',.5,.45),
}
if __name__=='__main__':
    for k in (sys.argv[1:] or J): b9.make(*J[k])
