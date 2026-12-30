#!/usr/bin/env python3
"""ALFA cerebro escolher-modelo-aparelho: versao Python da funcao, PC/servidor."""
import json,datetime
def executar(entrada=""):
 return {"ok":True,"dona":"ALFA","categoria":"cerebro","funcao":"escolher-modelo-aparelho","resultado":"escolher-modelo-aparelho: "+str(entrada),"quando":datetime.datetime.now().isoformat()}
if __name__=="__main__": print(json.dumps(executar("teste"),ensure_ascii=False))
