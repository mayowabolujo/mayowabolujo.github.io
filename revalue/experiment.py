"""Synthetic resale experiment. No customer records or operational estimates."""
from random import Random
from statistics import mean, median
from math import exp
import json
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import mean_absolute_error, confusion_matrix, f1_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

def simulate(n=1200):
    rng = Random(42)
    for month in range(1, n+1):
        age = rng.uniform(0,12)
        condition = rng.randint(1,5)
        comparable = rng.uniform(180,900)
        asking = comparable*rng.uniform(.5,1.15)
        value = comparable*.76 + 27*condition - 14*age
        sold = rng.random() < 1/(1+exp((asking-value)/55))
        eventual_price = max(10, value + rng.gauss(0,55))
        yield [age,condition,comparable,asking],eventual_price,int(sold)

def evaluate():
    x,y,s = map(list,zip(*simulate()))
    # Last 20% in generation order. There is no real time trend.
    k = 960
    reg = LinearRegression().fit(x[:k],y[:k])
    clf = make_pipeline(StandardScaler(),LogisticRegression()).fit(x[:k],s[:k])
    p = clf.predict(x[k:])
    baseline = [int(mean(s[:k])>=.5)]*len(p)
    return dict(holdout=len(p),median_mae=mean_absolute_error(y[k:],[median(y[:k])]*len(p)),
        linear_mae=mean_absolute_error(y[k:],reg.predict(x[k:])),
        majority_f1=f1_score(s[k:],baseline),logistic_f1=f1_score(s[k:],p),
        confusion=confusion_matrix(s[k:],p,labels=[0,1]).tolist())

if __name__=='__main__':
    print(json.dumps(evaluate(),indent=2))
