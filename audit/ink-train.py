# UCI Pen-Based Recognition of Handwritten Digits, Alpaydin & Alimoglu, CC BY 4.0
import json, numpy as np
from sklearn.neural_network import MLPClassifier
x,y=[np.array(json.load(open('../'+p+'.json'))) for p in ['train','test']]
model=MLPClassifier(hidden_layer_sizes=(56,),random_state=42,max_iter=85,alpha=.01).fit(x[:,1:],x[:,0])
weights=[dict(w=w.T.round(5).tolist(),b=b.round(5).tolist()) for w,b in zip(model.coefs_,model.intercepts_)]
json.dump(weights,open('src/utils/inkWeights.json','w'),separators=(',',':'))
p=model.predict_proba(y[:,1:])
for t in [0,.95,.99,.999]:
 m=p.max(1)>=t
 print(t,len(x),len(y),m.sum(),(p[m].argmax(1)==y[m,0]).sum())
