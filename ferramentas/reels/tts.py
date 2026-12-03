import sys,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro("models/kokoro-v1.0.int8.onnx","models/voices-v1.0.bin")
voice,text,out=sys.argv[1],sys.argv[2],sys.argv[3]
s,sr=k.create(text,voice=voice,speed=float(sys.argv[4]) if len(sys.argv)>4 else 1.0,lang="pt-br")
sf.write(out,s,sr);print(out,len(s)/sr)
