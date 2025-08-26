class Solution(object):
    def romanToInt(self, s):
        """
        :type s: str
        :rtype: int
        """
        a = list(s)
        new = []
        sum = 0
        iv = 0
        ix = 0
        xl = 0
        xc = 0 
        cd = 0
        cm = 0
        
        b = { 'I':1,
        'V':5,
        'IV':4,
        'IX':9,
        'XL':40,
        'XC':90,
        'X':10,
        'L':50,
        'C':100,
        'CD':400,
        'CM':900,
        'D':500,
        'M':1000,
        }
        i = len(a)-1
        # for i in range(len(a)-1,-1,-1):
        while (i>=0):
            used=False
            if (i == 0):
                sum += b[a[i]]
                break 
            if (a[i] == 'V' and a[i-1] == 'I'):
                sum += b['IV']
                i -= 1
                used = True
            if (a[i] == 'X' and a[i-1] == 'I'):
                sum += b['IX']
                i -= 1
                used = True
            if (a[i] == 'L' and a[i-1] == 'X'):
                sum += b['XL']
                i -= 1
                used = True
            if (a[i] == 'C' and a[i-1] == 'X'):
                sum += b['XC']
                i -= 1
                used = True
            if (a[i] == 'D' and a[i-1] == 'C'):
                sum += b['CD']
                i -= 1
                used = True
            if (a[i] == 'M' and a[i-1] == 'C'):
                # cm = 900
                sum += b['CM']
                i -= 1
                used = True
              
              
            if (not used):
                sum += b[a[i]]
            print(i)
            i -=1              
        # summi =  iv + ix + xl +xc +cd + cm
        return sum
