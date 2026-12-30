#!/usr/bin/env python3
"""ALFA fonte origem-arquivo: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"ALFA","categoria":"fonte","funcao":"origem-arquivo","resultado":"origem-arquivo: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
