import unittest
from experiment import simulate,evaluate
class Test(unittest.TestCase):
    def test_seed(self):
        self.assertEqual(list(simulate(10)),list(simulate(10)))
    def test_domain(self):
        for x,y,s in simulate():
            self.assertTrue(len(x)==4 and y>=10 and s in (0,1))
    def test_results(self):
        r=evaluate()
        self.assertEqual(sum(map(sum,r['confusion'])),240)
        self.assertLess(r['linear_mae'],r['median_mae'])
        self.assertGreater(r['logistic_f1'],r['majority_f1'])
if __name__=='__main__': unittest.main()
