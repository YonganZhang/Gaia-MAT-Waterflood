"""Evaluate archived surrogate predictions against OPM oil objectives by horizon."""
import csv
import json
from pathlib import Path
import sys

import numpy as np
from scipy.stats import kendalltau, spearmanr

def evaluate(path):
    with Path(path).open() as handle:
        rows = list(csv.DictReader(handle))
    result = {}
    for horizon in ('short','long'):
        pairs = np.array([[float(row['opm_oil_sm3']),float(row['predicted_oil_sm3'])]
                          for row in rows if row['horizon'] == horizon])
        truth, prediction = pairs.T
        assert len(truth) == 10 and np.all(truth > 0)
        result[horizon] = {
            'n':len(truth), 'mean_absolute_relative_error':float(np.mean(abs(prediction/truth-1))),
            'spearman_rho':float(spearmanr(prediction,truth).statistic),
            'kendall_tau':float(kendalltau(prediction,truth).statistic),
            'top_pick_regret_fraction':float(1-truth[prediction.argmax()]/truth.max()),
        }
    return result

if __name__ == '__main__':
    print(json.dumps(evaluate(sys.argv[1]),indent=2))
