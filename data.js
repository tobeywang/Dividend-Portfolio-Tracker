const DEFAULT_DATA = {
    "budget": 2120000,
    "portfolio": [
        {
            "id": 1,
            "code": "0050",
            "name": "元大台灣50(國泰證+中信證)",
            "cost": 549095,
            "shares": 10200,
            "sharesBefore2026": 7795,
            "estShares": 800,
            "div": 1.6,
            "divs": [
                1,
                0.6
            ],
            "price": 86.5,
            "months": "1,7",
            "divDates": [
                22,
                21
            ],
            "saveBank": "中信",
            "targetPrice": 86.15,
            "targetYield": 2,
            "divClosePrice": [
                0,
                0
            ]
        },
        {
            "id": 2,
            "code": "00878",
            "name": "國泰永續高股息",
            "cost": 400235,
            "shares": 18000,
            "sharesBefore2026": 16000,
            "estShares": 0,
            "div": 3.34,
            "divs": [
                0.42,
                0.66,
                1.01,
                1.25
            ],
            "price": 27.23,
            "months": "2,5,8,11",
            "divDates": [
                26,
                19,
                18,
                17
            ],
            "saveBank": "台新",
            "targetPrice": 27.47,
            "targetYield": 10,
            "divClosePrice": [
                0,
                0,
                33.75,
                32.43
            ]
        },
        {
            "id": 3,
            "code": "00713",
            "name": "元大高息低波",
            "cost": 50759,
            "shares": 1000,
            "sharesBefore2026": 1230,
            "estShares": 0,
            "div": 4.9,
            "divs": [
                1.4,
                1,
                1.25,
                1.25
            ],
            "price": 58.6,
            "months": "3,6,9,12",
            "divDates": [
                21,
                22,
                21,
                21
            ],
            "saveBank": "台灣",
            "targetPrice": 59.1,
            "targetYield": 8,
            "divClosePrice": [
                0,
                0,
                65.1,
                58.6
            ]
        },
        {
            "id": 5,
            "code": "0056",
            "name": "元大高股息",
            "cost": 381212,
            "shares": 9300,
            "sharesBefore2026": 0,
            "estShares": 700,
            "div": 4.936,
            "divs": [
                0.866,
                1,
                1.35,
                1.72
            ],
            "price": 44.17,
            "months": "1,4,7,10",
            "divDates": [
                22,
                23,
                21,
                22
            ],
            "saveBank": "中信",
            "targetPrice": 44.52,
            "targetYield": 10,
            "divClosePrice": [
                0,
                0,
                0,
                58.75
            ]
        },
        {
            "id": 6,
            "code": "00919",
            "name": "群益台灣精選",
            "cost": 204145,
            "shares": 8000,
            "sharesBefore2026": 0,
            "estShares": 0,
            "div": 4.13,
            "divs": [
                0.78,
                1,
                1.1,
                1.25
            ],
            "price": 24.82,
            "months": "3,6,9,12",
            "divDates": [
                18,
                16,
                16,
                16
            ],
            "saveBank": "中信",
            "targetPrice": 25,
            "targetYield": 11,
            "divClosePrice": [
                0,
                0,
                32.74,
                24.82
            ]
        },
        {
            "id": 8,
            "code": "2882",
            "name": "國泰金",
            "cost": 35000,
            "shares": 1000,
            "sharesBefore2026": 1000,
            "estShares": 0,
            "div": 3.5,
            "divs": [
                3.5
            ],
            "price": 90.8,
            "months": "6",
            "divDates": [
                30
            ],
            "saveBank": "國泰",
            "targetPrice": 72.92,
            "targetYield": 5,
            "divClosePrice": [
                0
            ]
        }
    ],
    "transactions": [
        {
            "date": "2026-12-15",
            "code": "00919",
            "type": "Buy",
            "shares": 100,
            "price": 26,
            "total": 2600
        },
        {
            "date": "2026-11-20",
            "code": "0050",
            "type": "Buy",
            "shares": 100,
            "price": 85.35,
            "total": 8535
        },
        {
            "date": "2026-11-04",
            "code": "00919",
            "type": "Buy",
            "shares": 100,
            "price": 31.1,
            "total": 3110
        },
        {
            "date": "2026-11-04",
            "code": "0050",
            "type": "Buy",
            "shares": 50,
            "price": 99.5,
            "total": 4975
        },
        {
            "date": "2026-11-03",
            "code": "0056",
            "type": "Buy",
            "shares": 100,
            "price": 54.3,
            "total": 5430
        },
        {
            "date": "2026-11-03",
            "code": "0050",
            "type": "Buy",
            "shares": 50,
            "price": 101.95,
            "total": 5098
        },
        {
            "date": "2026-10-30",
            "code": "0056",
            "type": "Buy",
            "shares": 100,
            "price": 55,
            "total": 5500
        },
        {
            "date": "2026-10-22",
            "code": "0056",
            "type": "Buy",
            "shares": 300,
            "price": 56.6,
            "total": 16980
        },
        {
            "date": "2026-10-22",
            "code": "0056",
            "type": "Buy",
            "shares": 300,
            "price": 56.9,
            "total": 17070
        },
        {
            "date": "2026-10-20",
            "code": "0056",
            "type": "Buy",
            "shares": 500,
            "price": 57.65,
            "total": 28825
        },
        {
            "date": "2026-10-15",
            "code": "0050",
            "type": "Buy",
            "shares": 100,
            "price": 109.15,
            "total": 10915
        },
        {
            "date": "2026-10-15",
            "code": "00713",
            "type": "Sell",
            "shares": 1000,
            "price": 65.7,
            "total": 65700
        },
        {
            "date": "2026-10-15",
            "code": "0050",
            "type": "Buy",
            "shares": 100,
            "price": 108.9,
            "total": 10890
        },
        {
            "date": "2026-10-15",
            "code": "0050",
            "type": "Buy",
            "shares": 100,
            "price": 109.3,
            "total": 10930
        },
        {
            "date": "2026-10-13",
            "code": "0050",
            "type": "Buy",
            "shares": 70,
            "price": 112,
            "total": 7840
        },
        {
            "date": "2026-10-05",
            "code": "00919",
            "type": "Buy",
            "shares": 200,
            "price": 31.7,
            "total": 6340
        },
        {
            "date": "2026-09-23",
            "code": "00919",
            "type": "Buy",
            "shares": 200,
            "price": 32.1,
            "total": 6420
        },
        {
            "date": "2026-09-17",
            "code": "00919",
            "type": "Buy",
            "shares": 200,
            "price": 32.05,
            "total": 6410
        },
        {
            "date": "2026-09-07",
            "code": "00919",
            "type": "Buy",
            "shares": 200,
            "price": 32.8,
            "total": 6560
        },
        {
            "date": "2026-08-06",
            "code": "00919",
            "type": "Buy",
            "shares": 1000,
            "price": 29.59,
            "total": 29590
        },
        {
            "date": "2026-07-29",
            "code": "0050",
            "type": "Buy",
            "shares": 50,
            "price": 93.9,
            "total": 4696
        },
        {
            "date": "2026-07-28",
            "code": "0050",
            "type": "Buy",
            "shares": 51,
            "price": 97.1,
            "total": 4953
        },
        {
            "date": "2026-07-27",
            "code": "0050",
            "type": "Buy",
            "shares": 29,
            "price": 100.81,
            "total": 2923
        },
        {
            "date": "2026-07-20",
            "code": "0050",
            "type": "Buy",
            "shares": 71,
            "price": 99.25,
            "total": 7047
        },
        {
            "date": "2026-06-24",
            "code": "0050",
            "type": "Buy",
            "shares": 132,
            "price": 106.35,
            "total": 14038
        },
        {
            "date": "2026-04-27",
            "code": "0056",
            "type": "Buy",
            "shares": 2000,
            "price": 40.9,
            "total": 81800
        },
        {
            "date": "2026-03-05",
            "code": "00919",
            "type": "Buy",
            "shares": 2000,
            "price": 23.97,
            "total": 47940
        },
        {
            "date": "2026-03-24",
            "code": "00919",
            "type": "Buy",
            "shares": 1000,
            "price": 22.4,
            "total": 22400
        },
        {
            "date": "2026-01-21",
            "code": "0056",
            "type": "Buy",
            "shares": 2000,
            "price": 38.26,
            "total": 76520
        },
        {
            "date": "2026-01-21",
            "code": "0050",
            "type": "Buy",
            "shares": 1000,
            "price": 71.95,
            "total": 71950
        },
        {
            "date": "2026-01-05",
            "code": "00713",
            "type": "Buy",
            "shares": 770,
            "price": 50.61,
            "total": 38977
        },
        {
            "date": "2026-01-05",
            "code": "0056",
            "type": "Buy",
            "shares": 2000,
            "price": 37.2,
            "total": 74409
        },
        {
            "date": "2026-01-05",
            "code": "00878",
            "type": "Buy",
            "shares": 1000,
            "price": 21.9,
            "total": 21908
        },
        {
            "date": "2025-12-30",
            "code": "0050",
            "type": "Buy",
            "shares": 502,
            "price": 65.22,
            "total": 32743
        },
        {
            "date": "2026-01-08",
            "code": "00878",
            "type": "Buy",
            "shares": 1000,
            "price": 22.12,
            "total": 22128
        },
        {
            "date": "2026-01-09",
            "code": "0056",
            "type": "Buy",
            "shares": 2000,
            "price": 37.29,
            "total": 74589
        },
        {
            "date": "2026-02-25",
            "code": "00919",
            "type": "Buy",
            "shares": 3000,
            "price": 24.24,
            "total": 72749
        }
    ],
    "fundTransactions": [
        {
            "id": 1782350970279,
            "date": "2026-06-15",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 64.15,
            "units": 77.9,
            "amount": 5000,
            "fee": 0,
            "total": 5000
        },
        {
            "id": 1777348287968,
            "date": "2026-05-15",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 58.3,
            "units": 85.8,
            "amount": 5000,
            "fee": 0,
            "total": 5000
        },
        {
            "id": 1777348287968,
            "date": "2026-04-15",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 51.44,
            "units": 97.2,
            "amount": 5000,
            "fee": 0,
            "total": 5000
        },
        {
            "id": 1774404048408,
            "date": "2026-03-16",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 46,
            "units": 108.7,
            "amount": 5000,
            "fee": 0,
            "total": 5000
        },
        {
            "id": 1772414487007,
            "date": "2026-02-23",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 47.02,
            "units": 106.3,
            "amount": 5000,
            "fee": 0,
            "total": 5000
        },
        {
            "id": 1768718753300,
            "date": "2026-01-15",
            "name": "0050連結累積",
            "type": "Buy",
            "nav": 42.36,
            "units": 236.1,
            "amount": 10000,
            "fee": 0,
            "total": 10000
        }
    ],
    "fundNewNav": 56.85,
    "shortTermTargetDate": "2032-12-31",
    "shortTerm": [
        {
            "code": "0050",
            "name": "元大台灣50",
            "date": "2026-04-29",
            "shares": 1000,
            "cost": 91.65,
            "price": 86.5
        }
    ],
    "shortTerm_history": [
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-01-21",
            "shares": 1000,
            "cost": 38.394,
            "price": 44.85
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-01-21",
            "shares": 5000,
            "cost": 38.3044,
            "price": 44.85
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-01-22",
            "shares": 2000,
            "cost": 37.91,
            "price": 44.85
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-02-02",
            "shares": 2000,
            "cost": 37.08,
            "price": 44.85
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-03-04",
            "shares": 3000,
            "cost": 37.76,
            "price": 44.85
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-03-10",
            "shares": 2000,
            "cost": 37.85,
            "price": 44.85
        },
        {
            "code": "0050",
            "name": "元大台灣50",
            "date": "2026-04-28",
            "shares": 1000,
            "cost": 93,
            "price": 97
        },
        {
            "code": "0050",
            "name": "元大台灣50",
            "date": "2026-04-29",
            "shares": 1000,
            "cost": 90.3,
            "price": 97
        }
    ],
    "shortTermSell": [
        {
            "code": "00713",
            "name": "元大台灣高息低波",
            "date": "2026-04-17",
            "shares": 1000,
            "cost": 51.973,
            "price": 53870,
            "div": 1.4
        },
        {
            "code": "0050",
            "name": "元大台灣50",
            "date": "2026-05-14",
            "shares": 1000,
            "cost": 91.65,
            "price": 95818,
            "div": 0
        },
        {
            "code": "0056",
            "name": "元大高股息",
            "date": "2026-05-14",
            "shares": 15000,
            "cost": 37.93,
            "price": 678364,
            "div": 1.3464
        }
    ],
    "singleStockRebalance": {
        "buyPrices": {
            "00919": 25.95
        },
        "startMonth": "2026-11"
    }
};
