#!/usr/bin/env python3
"""Som da marca: o risco do marca-texto no papel (0,34 s). Gera som-grifo.wav. Sintetizado aqui, sem amostra de terceiros."""
import numpy as np, wave
R=48000;N=int(R*.34);t=np.arange(N)/R;g=np.random.default_rng(7)
def banda(x,a,b):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(F*np.exp(-((np.log(np.maximum(f,1)/((a*b)**.5))/np.log(b/a))**2)*2.2),len(x))
env=np.clip(t/.02,0,1)*np.clip((.34-t)/.09,0,1)*(.72+.28*np.sin(2*np.pi*23*t+1))
papel=banda(g.standard_normal(N),1800,7200);papel/=abs(papel).max()
fr=1250+520*t/.34;chio=np.sin(2*np.pi*np.cumsum(fr*(1+.012*np.sin(2*np.pi*61*t)))/R)*np.clip((t-.05)/.05,0,1)*np.exp(-((t-.2)/.09)**2)
toque=np.sin(2*np.pi*150*t)*np.exp(-t/.018)
x=papel*env*.62+chio*env*.10+toque*.42;x*=.8/abs(x).max()
w=wave.open(__file__.replace('som.py','som-grifo.wav'),'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((np.repeat(x[:,None],2,1)*32767).astype('<i2').tobytes());w.close()
