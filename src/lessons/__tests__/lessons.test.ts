import { describe, expect, it } from '@jest/globals';

import { findTopic } from '@/learning-path/progression';

import { explanationText, grade, normalizeTyped, score, type Answer } from '../answers';
import v1raw from '../content/1.1.1.EP001.json';
import v2raw from '../content/1-1-2.json';
import v3raw from '../content/1-1-3.json';
import v4raw from '../content/1-1-4.json';
import v5raw from '../content/1-1-5.json';
import v6raw from '../content/1-1-6.json';
import v7raw from '../content/1-1-7.json';
import v21raw from '../content/1-2-1.json';
import v22raw from '../content/1-2-2.json';
import v23raw from '../content/1-2-3.json';
import v24raw from '../content/1-2-4.json';
import v25raw from '../content/1-2-5.json';
import v26raw from '../content/1-2-6.json';
import v27raw from '../content/1-2-7.json';
import v28raw from '../content/1-2-8.json';
import v29raw from '../content/1-2-9.json';
import v210raw from '../content/1-2-10.json';
import v211raw from '../content/1-2-11.json';
import v212raw from '../content/1-2-12.json';
import v213raw from '../content/1-2-13.json';
import v214raw from '../content/1-2-14.json';
import v131raw from '../content/1-3-1.json';
import v132raw from '../content/1-3-2.json';
import v133raw from '../content/1-3-3.json';
import v134raw from '../content/1-3-4.json';
import v135raw from '../content/1-3-5.json';
import v136raw from '../content/1-3-6.json';
import v137raw from '../content/1-3-7.json';
import v138raw from '../content/1-3-8.json';
import v139raw from '../content/1-3-9.json';
import v1310raw from '../content/1-3-10.json';
import v1311raw from '../content/1-3-11.json';
import v1312raw from '../content/1-3-12.json';
import v1313raw from '../content/1-3-13.json';
import v1314raw from '../content/1-3-14.json';
import v1315raw from '../content/1-3-15.json';
import v141raw from '../content/1-4-1.json';
import v142raw from '../content/1-4-2.json';
import v143raw from '../content/1-4-3.json';
import v144raw from '../content/1-4-4.json';
import v145raw from '../content/1-4-5.json';
import v146raw from '../content/1-4-6.json';
import v147raw from '../content/1-4-7.json';
import v148raw from '../content/1-4-8.json';
import v149raw from '../content/1-4-9.json';
import v1410raw from '../content/1-4-10.json';
import v1411raw from '../content/1-4-11.json';
import v1412raw from '../content/1-4-12.json';
import v1413raw from '../content/1-4-13.json';
import v1414raw from '../content/1-4-14.json';
import v1415raw from '../content/1-4-15.json';
import v1416raw from '../content/1-4-16.json';
import v151raw from '../content/1-5-1.json';
import v152raw from '../content/1-5-2.json';
import v153raw from '../content/1-5-3.json';
import v159raw from '../content/1-5-9.json';
import v1510raw from '../content/1-5-10.json';
import v1511raw from '../content/1-5-11.json';
import v1512raw from '../content/1-5-12.json';
import v1513raw from '../content/1-5-13.json';
import v1514raw from '../content/1-5-14.json';
import v1515raw from '../content/1-5-15.json';
import v1516raw from '../content/1-5-16.json';
import v2101raw from '../content/2-1-1.json';
import v2102raw from '../content/2-1-2.json';
import v2103raw from '../content/2-1-3.json';
import v2104raw from '../content/2-1-4.json';
import v2105raw from '../content/2-1-5.json';
import v2106raw from '../content/2-1-6.json';
import v2107raw from '../content/2-1-7.json';
import v2108raw from '../content/2-1-8.json';
import v2109raw from '../content/2-1-9.json';
import v2110raw from '../content/2-1-10.json';
import v2111raw from '../content/2-1-11.json';
import v2112raw from '../content/2-1-12.json';
import v2113raw from '../content/2-1-13.json';
import v2114raw from '../content/2-1-14.json';
import v2201raw from '../content/2-2-1.json';
import v2202raw from '../content/2-2-2.json';
import v2203raw from '../content/2-2-3.json';
import v2204raw from '../content/2-2-4.json';
import v2205raw from '../content/2-2-5.json';
import v2206raw from '../content/2-2-6.json';
import v2207raw from '../content/2-2-7.json';
import v2208raw from '../content/2-2-8.json';
import v2209raw from '../content/2-2-9.json';
import v2210raw from '../content/2-2-10.json';
import v2211raw from '../content/2-2-11.json';
import v2212raw from '../content/2-2-12.json';
import v2213raw from '../content/2-2-13.json';
import v2214raw from '../content/2-2-14.json';
import v2215raw from '../content/2-2-15.json';
import v2216raw from '../content/2-2-16.json';
import v2217raw from '../content/2-2-17.json';
import v231raw from '../content/2-3-1.json';
import v232raw from '../content/2-3-2.json';
import v233raw from '../content/2-3-3.json';
import v234raw from '../content/2-3-4.json';
import v235raw from '../content/2-3-5.json';
import v236raw from '../content/2-3-6.json';
import v237raw from '../content/2-3-7.json';
import v238raw from '../content/2-3-8.json';
import v239raw from '../content/2-3-9.json';
import v2310raw from '../content/2-3-10.json';
import v2311raw from '../content/2-3-11.json';
import v2312raw from '../content/2-3-12.json';
import v2313raw from '../content/2-3-13.json';
import v2314raw from '../content/2-3-14.json';
import v241raw from '../content/2-4-1.json';
import v242raw from '../content/2-4-2.json';
import v243raw from '../content/2-4-3.json';
import v244raw from '../content/2-4-4.json';
import v245raw from '../content/2-4-5.json';
import v246raw from '../content/2-4-6.json';
import v247raw from '../content/2-4-7.json';
import v248raw from '../content/2-4-8.json';
import v249raw from '../content/2-4-9.json';
import v2410raw from '../content/2-4-10.json';
import v2411raw from '../content/2-4-11.json';
import v2412raw from '../content/2-4-12.json';
import v2413raw from '../content/2-4-13.json';
import v2414raw from '../content/2-4-14.json';
import v2415raw from '../content/2-4-15.json';
import v2416raw from '../content/2-4-16.json';
import v2417raw from '../content/2-4-17.json';
import v251raw from '../content/2-5-1.json';
import v252raw from '../content/2-5-2.json';
import v253raw from '../content/2-5-3.json';
import v254raw from '../content/2-5-4.json';
import v255raw from '../content/2-5-5.json';
import v256raw from '../content/2-5-6.json';
import v257raw from '../content/2-5-7.json';
import v258raw from '../content/2-5-8.json';
import v259raw from '../content/2-5-9.json';
import v2510raw from '../content/2-5-10.json';
import v2511raw from '../content/2-5-11.json';
import v2512raw from '../content/2-5-12.json';
import v2513raw from '../content/2-5-13.json';
import v2514raw from '../content/2-5-14.json';
import v311raw from '../content/3-1-1.json';
import v312raw from '../content/3-1-2.json';
import v313raw from '../content/3-1-3.json';
import v314raw from '../content/3-1-4.json';
import v315raw from '../content/3-1-5.json';
import v316raw from '../content/3-1-6.json';
import v317raw from '../content/3-1-7.json';
import v318raw from '../content/3-1-8.json';
import v319raw from '../content/3-1-9.json';
import v3110raw from '../content/3-1-10.json';
import v3111raw from '../content/3-1-11.json';
import v3112raw from '../content/3-1-12.json';
import v3113raw from '../content/3-1-13.json';
import v3114raw from '../content/3-1-14.json';
import v3115raw from '../content/3-1-15.json';
import v3116raw from '../content/3-1-16.json';
import v3117raw from '../content/3-1-17.json';
import v3118raw from '../content/3-1-18.json';
import v3119raw from '../content/3-1-19.json';
import v3120raw from '../content/3-1-20.json';
import v321raw from '../content/3-2-1.json';
import v322raw from '../content/3-2-2.json';
import v323raw from '../content/3-2-3.json';
import v324raw from '../content/3-2-4.json';
import v325raw from '../content/3-2-5.json';
import v326raw from '../content/3-2-6.json';
import v327raw from '../content/3-2-7.json';
import v328raw from '../content/3-2-8.json';
import v329raw from '../content/3-2-9.json';
import v3210raw from '../content/3-2-10.json';
import v3211raw from '../content/3-2-11.json';
import v3212raw from '../content/3-2-12.json';
import v3213raw from '../content/3-2-13.json';
import v331raw from '../content/3-3-1.json';
import v332raw from '../content/3-3-2.json';
import v333raw from '../content/3-3-3.json';
import v334raw from '../content/3-3-4.json';
import v335raw from '../content/3-3-5.json';
import v336raw from '../content/3-3-6.json';
import v337raw from '../content/3-3-7.json';
import v338raw from '../content/3-3-8.json';
import v339raw from '../content/3-3-9.json';
import v3310raw from '../content/3-3-10.json';
import v3311raw from '../content/3-3-11.json';
import v3312raw from '../content/3-3-12.json';
import v3313raw from '../content/3-3-13.json';
import v3314raw from '../content/3-3-14.json';
import v3315raw from '../content/3-3-15.json';
import v3316raw from '../content/3-3-16.json';
import v3317raw from '../content/3-3-17.json';
import v3318raw from '../content/3-3-18.json';
import v3319raw from '../content/3-3-19.json';
import v3320raw from '../content/3-3-20.json';
import v3321raw from '../content/3-3-21.json';
import v3322raw from '../content/3-3-22.json';
import v3323raw from '../content/3-3-23.json';
import v3324raw from '../content/3-3-24.json';
import v3325raw from '../content/3-3-25.json';
import v341raw from '../content/3-4-1.json';
import v342raw from '../content/3-4-2.json';
import v343raw from '../content/3-4-3.json';
import v344raw from '../content/3-4-4.json';
import v345raw from '../content/3-4-5.json';
import v346raw from '../content/3-4-6.json';
import v347raw from '../content/3-4-7.json';
import v348raw from '../content/3-4-8.json';
import v349raw from '../content/3-4-9.json';
import v3410raw from '../content/3-4-10.json';
import v3411raw from '../content/3-4-11.json';
import v3412raw from '../content/3-4-12.json';
import v3413raw from '../content/3-4-13.json';
import v3414raw from '../content/3-4-14.json';
import v3415raw from '../content/3-4-15.json';
import v3416raw from '../content/3-4-16.json';
import v3417raw from '../content/3-4-17.json';
import v3418raw from '../content/3-4-18.json';
import v351raw from '../content/3-5-1.json';
import v352raw from '../content/3-5-2.json';
import v353raw from '../content/3-5-3.json';
import v354raw from '../content/3-5-4.json';
import v355raw from '../content/3-5-5.json';
import v356raw from '../content/3-5-6.json';
import v357raw from '../content/3-5-7.json';
import v358raw from '../content/3-5-8.json';
import v359raw from '../content/3-5-9.json';
import v3510raw from '../content/3-5-10.json';
import v3511raw from '../content/3-5-11.json';
import v3512raw from '../content/3-5-12.json';
import v3513raw from '../content/3-5-13.json';
import v3514raw from '../content/3-5-14.json';
import v3515raw from '../content/3-5-15.json';
import v3516raw from '../content/3-5-16.json';
import v3517raw from '../content/3-5-17.json';
import v3518raw from '../content/3-5-18.json';
import v3519raw from '../content/3-5-19.json';
import v3520raw from '../content/3-5-20.json';
import v3521raw from '../content/3-5-21.json';
import v411raw from '../content/4-1-1.json';
import v412raw from '../content/4-1-2.json';
import v413raw from '../content/4-1-3.json';
import v414raw from '../content/4-1-4.json';
import v415raw from '../content/4-1-5.json';
import v416raw from '../content/4-1-6.json';
import v417raw from '../content/4-1-7.json';
import v418raw from '../content/4-1-8.json';
import v419raw from '../content/4-1-9.json';
import v4110raw from '../content/4-1-10.json';
import v4111raw from '../content/4-1-11.json';
import v4112raw from '../content/4-1-12.json';
import v4113raw from '../content/4-1-13.json';
import v4114raw from '../content/4-1-14.json';
import v4115raw from '../content/4-1-15.json';
import v4116raw from '../content/4-1-16.json';
import v4117raw from '../content/4-1-17.json';
import v4118raw from '../content/4-1-18.json';
import v4119raw from '../content/4-1-19.json';
import v4120raw from '../content/4-1-20.json';
import v4121raw from '../content/4-1-21.json';
import v4122raw from '../content/4-1-22.json';
import v4123raw from '../content/4-1-23.json';
import v4124raw from '../content/4-1-24.json';
import v4125raw from '../content/4-1-25.json';
import v4126raw from '../content/4-1-26.json';
import v4127raw from '../content/4-1-27.json';
import v4128raw from '../content/4-1-28.json';
import v4129raw from '../content/4-1-29.json';
import v4130raw from '../content/4-1-30.json';
import v4131raw from '../content/4-1-31.json';
import v4132raw from '../content/4-1-32.json';
import v4133raw from '../content/4-1-33.json';
import v4134raw from '../content/4-1-34.json';
import v4135raw from '../content/4-1-35.json';
import v421raw from '../content/4-2-1.json';
import v422raw from '../content/4-2-2.json';
import v423raw from '../content/4-2-3.json';
import v424raw from '../content/4-2-4.json';
import v425raw from '../content/4-2-5.json';
import v426raw from '../content/4-2-6.json';
import v427raw from '../content/4-2-7.json';
import v428raw from '../content/4-2-8.json';
import v429raw from '../content/4-2-9.json';
import v4210raw from '../content/4-2-10.json';
import v4211raw from '../content/4-2-11.json';
import v4212raw from '../content/4-2-12.json';
import v4213raw from '../content/4-2-13.json';
import v4214raw from '../content/4-2-14.json';
import v4215raw from '../content/4-2-15.json';
import v4216raw from '../content/4-2-16.json';
import v4217raw from '../content/4-2-17.json';
import v4218raw from '../content/4-2-18.json';
import v4219raw from '../content/4-2-19.json';
import v4220raw from '../content/4-2-20.json';
import v4221raw from '../content/4-2-21.json';
import v4222raw from '../content/4-2-22.json';
import v4223raw from '../content/4-2-23.json';
import v4224raw from '../content/4-2-24.json';
import v4225raw from '../content/4-2-25.json';
import v4226raw from '../content/4-2-26.json';
import v4227raw from '../content/4-2-27.json';
import v4228raw from '../content/4-2-28.json';
import v4229raw from '../content/4-2-29.json';
import v4230raw from '../content/4-2-30.json';
import v4231raw from '../content/4-2-31.json';
import v4232raw from '../content/4-2-32.json';
import v4233raw from '../content/4-2-33.json';
import v4234raw from '../content/4-2-34.json';
import v4235raw from '../content/4-2-35.json';
import v4236raw from '../content/4-2-36.json';
import v4237raw from '../content/4-2-37.json';
import v4238raw from '../content/4-2-38.json';
import v4239raw from '../content/4-2-39.json';
import v4240raw from '../content/4-2-40.json';
import v4241raw from '../content/4-2-41.json';
import v431raw from '../content/4-3-1.json';
import v432raw from '../content/4-3-2.json';
import v434raw from '../content/4-3-4.json';
import v435raw from '../content/4-3-5.json';
import v436raw from '../content/4-3-6.json';
import v437raw from '../content/4-3-7.json';
import v438raw from '../content/4-3-8.json';
import v439raw from '../content/4-3-9.json';
import v4310raw from '../content/4-3-10.json';
import v4311raw from '../content/4-3-11.json';
import v4312raw from '../content/4-3-12.json';
import v4313raw from '../content/4-3-13.json';
import v4314raw from '../content/4-3-14.json';
import v4315raw from '../content/4-3-15.json';
import v4316raw from '../content/4-3-16.json';
import v4317raw from '../content/4-3-17.json';
import v441raw from '../content/4-4-1.json';
import v442raw from '../content/4-4-2.json';
import v443raw from '../content/4-4-3.json';
import v444raw from '../content/4-4-4.json';
import v445raw from '../content/4-4-5.json';
import v446raw from '../content/4-4-6.json';
import v447raw from '../content/4-4-7.json';
import v448raw from '../content/4-4-8.json';
import v449raw from '../content/4-4-9.json';
import v4410raw from '../content/4-4-10.json';
import v4411raw from '../content/4-4-11.json';
import v4412raw from '../content/4-4-12.json';
import v4413raw from '../content/4-4-13.json';
import v4414raw from '../content/4-4-14.json';
import v4415raw from '../content/4-4-15.json';
import v4416raw from '../content/4-4-16.json';
import v4417raw from '../content/4-4-17.json';
import v4418raw from '../content/4-4-18.json';
import v4419raw from '../content/4-4-19.json';
import v4420raw from '../content/4-4-20.json';
import v4421raw from '../content/4-4-21.json';
import v4422raw from '../content/4-4-22.json';
import v4423raw from '../content/4-4-23.json';
import v4424raw from '../content/4-4-24.json';
import v4425raw from '../content/4-4-25.json';
import v451raw from '../content/4-5-1.json';
import v452raw from '../content/4-5-2.json';
import v453raw from '../content/4-5-3.json';
import v454raw from '../content/4-5-4.json';
import v455raw from '../content/4-5-5.json';
import v456raw from '../content/4-5-6.json';
import v457raw from '../content/4-5-7.json';
import v458raw from '../content/4-5-8.json';
import v459raw from '../content/4-5-9.json';
import v4510raw from '../content/4-5-10.json';
import v4511raw from '../content/4-5-11.json';
import v4512raw from '../content/4-5-12.json';
import v4513raw from '../content/4-5-13.json';
import v4514raw from '../content/4-5-14.json';
import v4515raw from '../content/4-5-15.json';
import v4516raw from '../content/4-5-16.json';
import v4517raw from '../content/4-5-17.json';
import v4518raw from '../content/4-5-18.json';
import v4519raw from '../content/4-5-19.json';
import v4520raw from '../content/4-5-20.json';
import v4521raw from '../content/4-5-21.json';
import v4522raw from '../content/4-5-22.json';
import v4523raw from '../content/4-5-23.json';
import v511raw from '../content/5-1-1.json';
import v512raw from '../content/5-1-2.json';
import v513raw from '../content/5-1-3.json';
import v514raw from '../content/5-1-4.json';
import v515raw from '../content/5-1-5.json';
import v516raw from '../content/5-1-6.json';
import v517raw from '../content/5-1-7.json';
import v518raw from '../content/5-1-8.json';
import v519raw from '../content/5-1-9.json';
import v5111raw from '../content/5-1-11.json';
import v5112raw from '../content/5-1-12.json';
import v5113raw from '../content/5-1-13.json';
import v5114raw from '../content/5-1-14.json';
import v5115raw from '../content/5-1-15.json';
import v5116raw from '../content/5-1-16.json';
import v5117raw from '../content/5-1-17.json';
import v5118raw from '../content/5-1-18.json';
import v5119raw from '../content/5-1-19.json';
import v5120raw from '../content/5-1-20.json';
import v5121raw from '../content/5-1-21.json';
import v5122raw from '../content/5-1-22.json';
import v5123raw from '../content/5-1-23.json';
import v5124raw from '../content/5-1-24.json';
import v5125raw from '../content/5-1-25.json';
import v5126raw from '../content/5-1-26.json';
import v521raw from '../content/5-2-1.json';
import v522raw from '../content/5-2-2.json';
import v523raw from '../content/5-2-3.json';
import v524raw from '../content/5-2-4.json';
import v525raw from '../content/5-2-5.json';
import v526raw from '../content/5-2-6.json';
import v527raw from '../content/5-2-7.json';
import v528raw from '../content/5-2-8.json';
import v529raw from '../content/5-2-9.json';
import v5210raw from '../content/5-2-10.json';
import v5211raw from '../content/5-2-11.json';
import v5212raw from '../content/5-2-12.json';
import v5213raw from '../content/5-2-13.json';
import v5214raw from '../content/5-2-14.json';
import v5215raw from '../content/5-2-15.json';
import v5216raw from '../content/5-2-16.json';
import v5217raw from '../content/5-2-17.json';
import v5218raw from '../content/5-2-18.json';
import v5219raw from '../content/5-2-19.json';
import v5220raw from '../content/5-2-20.json';
import v5221raw from '../content/5-2-21.json';
import v5222raw from '../content/5-2-22.json';
import v5223raw from '../content/5-2-23.json';
import v5224raw from '../content/5-2-24.json';
import v531raw from '../content/5-3-1.json';
import v532raw from '../content/5-3-2.json';
import v533raw from '../content/5-3-3.json';
import v534raw from '../content/5-3-4.json';
import v535raw from '../content/5-3-5.json';
import v536raw from '../content/5-3-6.json';
import v537raw from '../content/5-3-7.json';
import v538raw from '../content/5-3-8.json';
import v539raw from '../content/5-3-9.json';
import v5310raw from '../content/5-3-10.json';
import v5311raw from '../content/5-3-11.json';
import v5312raw from '../content/5-3-12.json';
import v5313raw from '../content/5-3-13.json';
import v5314raw from '../content/5-3-14.json';
import v5315raw from '../content/5-3-15.json';
import v5316raw from '../content/5-3-16.json';
import v5317raw from '../content/5-3-17.json';
import v5318raw from '../content/5-3-18.json';
import v5319raw from '../content/5-3-19.json';
import v5320raw from '../content/5-3-20.json';
import v5321raw from '../content/5-3-21.json';
import v5322raw from '../content/5-3-22.json';
import v5323raw from '../content/5-3-23.json';
import v541raw from '../content/5-4-1.json';
import v542raw from '../content/5-4-2.json';
import v543raw from '../content/5-4-3.json';
import v544raw from '../content/5-4-4.json';
import v545raw from '../content/5-4-5.json';
import v546raw from '../content/5-4-6.json';
import v547raw from '../content/5-4-7.json';
import v548raw from '../content/5-4-8.json';
import v549raw from '../content/5-4-9.json';
import v5410raw from '../content/5-4-10.json';
import v5411raw from '../content/5-4-11.json';
import v5412raw from '../content/5-4-12.json';
import v5413raw from '../content/5-4-13.json';
import v5414raw from '../content/5-4-14.json';
import v5415raw from '../content/5-4-15.json';
import v5416raw from '../content/5-4-16.json';
import v5417raw from '../content/5-4-17.json';
import v5418raw from '../content/5-4-18.json';
import v5419raw from '../content/5-4-19.json';
import v5420raw from '../content/5-4-20.json';
import v5421raw from '../content/5-4-21.json';
import v5422raw from '../content/5-4-22.json';
import v5423raw from '../content/5-4-23.json';
import v5424raw from '../content/5-4-24.json';
import v5425raw from '../content/5-4-25.json';
import v551raw from '../content/5-5-1.json';
import v552raw from '../content/5-5-2.json';
import v553raw from '../content/5-5-3.json';
import v554raw from '../content/5-5-4.json';
import v555raw from '../content/5-5-5.json';
import v556raw from '../content/5-5-6.json';
import v557raw from '../content/5-5-7.json';
import v558raw from '../content/5-5-8.json';
import v559raw from '../content/5-5-9.json';
import v5510raw from '../content/5-5-10.json';
import v5511raw from '../content/5-5-11.json';
import v5512raw from '../content/5-5-12.json';
import v5513raw from '../content/5-5-13.json';
import v5514raw from '../content/5-5-14.json';
import v5515raw from '../content/5-5-15.json';
import v5516raw from '../content/5-5-16.json';
import v5517raw from '../content/5-5-17.json';
import v5518raw from '../content/5-5-18.json';
import v5519raw from '../content/5-5-19.json';
import v5520raw from '../content/5-5-20.json';
import v5521raw from '../content/5-5-21.json';
import v5522raw from '../content/5-5-22.json';
import v5523raw from '../content/5-5-23.json';
import v5524raw from '../content/5-5-24.json';
import v5525raw from '../content/5-5-25.json';
import {
  buildSteps,
  initialLessonFlow,
  lessonFlowReducer,
  lessonScore,
  nextCta,
  type LessonFlowState,
  type LessonStep,
} from '../lesson-flow';
import { parseList } from '../list-items';
import { loadLesson, type Lesson, type Question } from '../model';
import { LESSON_VISUALS, LIST_ICONS, visualsFor } from '../presentation';
import { curriculumTopicId, lessonForTopic } from '../registry';
import {
  bodyBudget,
  DEFAULT_BUDGET,
  estimateHeight,
  lessonScreens,
  pageBlockArt,
  screenBlocks,
  splitExamples,
  splitList,
  titleLines,
  type LessonScreen,
} from '../screens';
import { groupExamples, highlightList, keepSuffixes, splitTokenSentences, tokenizeGroups, tokenizeSentence } from '../sentence';

const v1 = loadLesson(v1raw);
const v2 = loadLesson(v2raw);
const v3 = loadLesson(v3raw);
const v4 = loadLesson(v4raw);
const v5 = loadLesson(v5raw);
const v6 = loadLesson(v6raw);
const v7 = loadLesson(v7raw);
const v21 = loadLesson(v21raw);
const v22 = loadLesson(v22raw);
const v23 = loadLesson(v23raw);
const v24 = loadLesson(v24raw);
const v25 = loadLesson(v25raw);
const v26 = loadLesson(v26raw);
const v27 = loadLesson(v27raw);
const v28 = loadLesson(v28raw);
const v29 = loadLesson(v29raw);
const v210 = loadLesson(v210raw);
const v211 = loadLesson(v211raw);
const v212 = loadLesson(v212raw);
const v213 = loadLesson(v213raw);
const v214 = loadLesson(v214raw);
const v131 = loadLesson(v131raw);
const v132 = loadLesson(v132raw);
const v133 = loadLesson(v133raw);
const v134 = loadLesson(v134raw);
const v135 = loadLesson(v135raw);
const v136 = loadLesson(v136raw);
const v137 = loadLesson(v137raw);
const v138 = loadLesson(v138raw);
const v139 = loadLesson(v139raw);
const v1310 = loadLesson(v1310raw);
const v1311 = loadLesson(v1311raw);
const v1312 = loadLesson(v1312raw);
const v1313 = loadLesson(v1313raw);
const v1314 = loadLesson(v1314raw);
const v1315 = loadLesson(v1315raw);
const v141 = loadLesson(v141raw);
const v142 = loadLesson(v142raw);
const v143 = loadLesson(v143raw);
const v144 = loadLesson(v144raw);
const v145 = loadLesson(v145raw);
const v146 = loadLesson(v146raw);
const v147 = loadLesson(v147raw);
const v148 = loadLesson(v148raw);
const v149 = loadLesson(v149raw);
const v1410 = loadLesson(v1410raw);
const v1411 = loadLesson(v1411raw);
const v1412 = loadLesson(v1412raw);
const v1413 = loadLesson(v1413raw);
const v1414 = loadLesson(v1414raw);
const v1415 = loadLesson(v1415raw);
const v1416 = loadLesson(v1416raw);
const v151 = loadLesson(v151raw);
const v152 = loadLesson(v152raw);
const v153 = loadLesson(v153raw);
const v159 = loadLesson(v159raw);
const v1510 = loadLesson(v1510raw);
const v1511 = loadLesson(v1511raw);
const v1512 = loadLesson(v1512raw);
const v1513 = loadLesson(v1513raw);
const v1514 = loadLesson(v1514raw);
const v1515 = loadLesson(v1515raw);
const v1516 = loadLesson(v1516raw);
const v2101 = loadLesson(v2101raw);
const v2102 = loadLesson(v2102raw);
const v2103 = loadLesson(v2103raw);
const v2104 = loadLesson(v2104raw);
const v2105 = loadLesson(v2105raw);
const v2106 = loadLesson(v2106raw);
const v2107 = loadLesson(v2107raw);
const v2108 = loadLesson(v2108raw);
const v2109 = loadLesson(v2109raw);
const v2110 = loadLesson(v2110raw);
const v2111 = loadLesson(v2111raw);
const v2112 = loadLesson(v2112raw);
const v2113 = loadLesson(v2113raw);
const v2114 = loadLesson(v2114raw);
const v2201 = loadLesson(v2201raw);
const v2202 = loadLesson(v2202raw);
const v2203 = loadLesson(v2203raw);
const v2204 = loadLesson(v2204raw);
const v2205 = loadLesson(v2205raw);
const v2206 = loadLesson(v2206raw);
const v2207 = loadLesson(v2207raw);
const v2208 = loadLesson(v2208raw);
const v2209 = loadLesson(v2209raw);
const v2210 = loadLesson(v2210raw);
const v2211 = loadLesson(v2211raw);
const v2212 = loadLesson(v2212raw);
const v2213 = loadLesson(v2213raw);
const v2214 = loadLesson(v2214raw);
const v2215 = loadLesson(v2215raw);
const v2216 = loadLesson(v2216raw);
const v2217 = loadLesson(v2217raw);
const v231 = loadLesson(v231raw);
const v232 = loadLesson(v232raw);
const v233 = loadLesson(v233raw);
const v234 = loadLesson(v234raw);
const v235 = loadLesson(v235raw);
const v236 = loadLesson(v236raw);
const v237 = loadLesson(v237raw);
const v238 = loadLesson(v238raw);
const v239 = loadLesson(v239raw);
const v2310 = loadLesson(v2310raw);
const v2311 = loadLesson(v2311raw);
const v2312 = loadLesson(v2312raw);
const v2313 = loadLesson(v2313raw);
const v2314 = loadLesson(v2314raw);
const v241 = loadLesson(v241raw);
const v242 = loadLesson(v242raw);
const v243 = loadLesson(v243raw);
const v244 = loadLesson(v244raw);
const v245 = loadLesson(v245raw);
const v246 = loadLesson(v246raw);
const v247 = loadLesson(v247raw);
const v248 = loadLesson(v248raw);
const v249 = loadLesson(v249raw);
const v2410 = loadLesson(v2410raw);
const v2411 = loadLesson(v2411raw);
const v2412 = loadLesson(v2412raw);
const v2413 = loadLesson(v2413raw);
const v2414 = loadLesson(v2414raw);
const v2415 = loadLesson(v2415raw);
const v2416 = loadLesson(v2416raw);
const v2417 = loadLesson(v2417raw);
const v251 = loadLesson(v251raw);
const v252 = loadLesson(v252raw);
const v253 = loadLesson(v253raw);
const v254 = loadLesson(v254raw);
const v255 = loadLesson(v255raw);
const v256 = loadLesson(v256raw);
const v257 = loadLesson(v257raw);
const v258 = loadLesson(v258raw);
const v259 = loadLesson(v259raw);
const v2510 = loadLesson(v2510raw);
const v2511 = loadLesson(v2511raw);
const v2512 = loadLesson(v2512raw);
const v2513 = loadLesson(v2513raw);
const v2514 = loadLesson(v2514raw);
const v311 = loadLesson(v311raw);
const v312 = loadLesson(v312raw);
const v313 = loadLesson(v313raw);
const v314 = loadLesson(v314raw);
const v315 = loadLesson(v315raw);
const v316 = loadLesson(v316raw);
const v317 = loadLesson(v317raw);
const v318 = loadLesson(v318raw);
const v319 = loadLesson(v319raw);
const v3110 = loadLesson(v3110raw);
const v3111 = loadLesson(v3111raw);
const v3112 = loadLesson(v3112raw);
const v3113 = loadLesson(v3113raw);
const v3114 = loadLesson(v3114raw);
const v3115 = loadLesson(v3115raw);
const v3116 = loadLesson(v3116raw);
const v3117 = loadLesson(v3117raw);
const v3118 = loadLesson(v3118raw);
const v3119 = loadLesson(v3119raw);
const v3120 = loadLesson(v3120raw);
const v321 = loadLesson(v321raw);
const v322 = loadLesson(v322raw);
const v323 = loadLesson(v323raw);
const v324 = loadLesson(v324raw);
const v325 = loadLesson(v325raw);
const v326 = loadLesson(v326raw);
const v327 = loadLesson(v327raw);
const v328 = loadLesson(v328raw);
const v329 = loadLesson(v329raw);
const v3210 = loadLesson(v3210raw);
const v3211 = loadLesson(v3211raw);
const v3212 = loadLesson(v3212raw);
const v3213 = loadLesson(v3213raw);
const v331 = loadLesson(v331raw);
const v332 = loadLesson(v332raw);
const v333 = loadLesson(v333raw);
const v334 = loadLesson(v334raw);
const v335 = loadLesson(v335raw);
const v336 = loadLesson(v336raw);
const v337 = loadLesson(v337raw);
const v338 = loadLesson(v338raw);
const v339 = loadLesson(v339raw);
const v3310 = loadLesson(v3310raw);
const v3311 = loadLesson(v3311raw);
const v3312 = loadLesson(v3312raw);
const v3313 = loadLesson(v3313raw);
const v3314 = loadLesson(v3314raw);
const v3315 = loadLesson(v3315raw);
const v3316 = loadLesson(v3316raw);
const v3317 = loadLesson(v3317raw);
const v3318 = loadLesson(v3318raw);
const v3319 = loadLesson(v3319raw);
const v3320 = loadLesson(v3320raw);
const v3321 = loadLesson(v3321raw);
const v3322 = loadLesson(v3322raw);
const v3323 = loadLesson(v3323raw);
const v3324 = loadLesson(v3324raw);
const v3325 = loadLesson(v3325raw);
const v341 = loadLesson(v341raw);
const v342 = loadLesson(v342raw);
const v343 = loadLesson(v343raw);
const v344 = loadLesson(v344raw);
const v345 = loadLesson(v345raw);
const v346 = loadLesson(v346raw);
const v347 = loadLesson(v347raw);
const v348 = loadLesson(v348raw);
const v349 = loadLesson(v349raw);
const v3410 = loadLesson(v3410raw);
const v3411 = loadLesson(v3411raw);
const v3412 = loadLesson(v3412raw);
const v3413 = loadLesson(v3413raw);
const v3414 = loadLesson(v3414raw);
const v3415 = loadLesson(v3415raw);
const v3416 = loadLesson(v3416raw);
const v3417 = loadLesson(v3417raw);
const v3418 = loadLesson(v3418raw);
const v351 = loadLesson(v351raw);
const v352 = loadLesson(v352raw);
const v353 = loadLesson(v353raw);
const v354 = loadLesson(v354raw);
const v355 = loadLesson(v355raw);
const v356 = loadLesson(v356raw);
const v357 = loadLesson(v357raw);
const v358 = loadLesson(v358raw);
const v359 = loadLesson(v359raw);
const v3510 = loadLesson(v3510raw);
const v3511 = loadLesson(v3511raw);
const v3512 = loadLesson(v3512raw);
const v3513 = loadLesson(v3513raw);
const v3514 = loadLesson(v3514raw);
const v3515 = loadLesson(v3515raw);
const v3516 = loadLesson(v3516raw);
const v3517 = loadLesson(v3517raw);
const v3518 = loadLesson(v3518raw);
const v3519 = loadLesson(v3519raw);
const v3520 = loadLesson(v3520raw);
const v3521 = loadLesson(v3521raw);
const v411 = loadLesson(v411raw);
const v412 = loadLesson(v412raw);
const v413 = loadLesson(v413raw);
const v414 = loadLesson(v414raw);
const v415 = loadLesson(v415raw);
const v416 = loadLesson(v416raw);
const v417 = loadLesson(v417raw);
const v418 = loadLesson(v418raw);
const v419 = loadLesson(v419raw);
const v4110 = loadLesson(v4110raw);
const v4111 = loadLesson(v4111raw);
const v4112 = loadLesson(v4112raw);
const v4113 = loadLesson(v4113raw);
const v4114 = loadLesson(v4114raw);
const v4115 = loadLesson(v4115raw);
const v4116 = loadLesson(v4116raw);
const v4117 = loadLesson(v4117raw);
const v4118 = loadLesson(v4118raw);
const v4119 = loadLesson(v4119raw);
const v4120 = loadLesson(v4120raw);
const v4121 = loadLesson(v4121raw);
const v4122 = loadLesson(v4122raw);
const v4123 = loadLesson(v4123raw);
const v4124 = loadLesson(v4124raw);
const v4125 = loadLesson(v4125raw);
const v4126 = loadLesson(v4126raw);
const v4127 = loadLesson(v4127raw);
const v4128 = loadLesson(v4128raw);
const v4129 = loadLesson(v4129raw);
const v4130 = loadLesson(v4130raw);
const v4131 = loadLesson(v4131raw);
const v4132 = loadLesson(v4132raw);
const v4133 = loadLesson(v4133raw);
const v4134 = loadLesson(v4134raw);
const v4135 = loadLesson(v4135raw);
const v421 = loadLesson(v421raw);
const v422 = loadLesson(v422raw);
const v423 = loadLesson(v423raw);
const v424 = loadLesson(v424raw);
const v425 = loadLesson(v425raw);
const v426 = loadLesson(v426raw);
const v427 = loadLesson(v427raw);
const v428 = loadLesson(v428raw);
const v429 = loadLesson(v429raw);
const v4210 = loadLesson(v4210raw);
const v4211 = loadLesson(v4211raw);
const v4212 = loadLesson(v4212raw);
const v4213 = loadLesson(v4213raw);
const v4214 = loadLesson(v4214raw);
const v4215 = loadLesson(v4215raw);
const v4216 = loadLesson(v4216raw);
const v4217 = loadLesson(v4217raw);
const v4218 = loadLesson(v4218raw);
const v4219 = loadLesson(v4219raw);
const v4220 = loadLesson(v4220raw);
const v4221 = loadLesson(v4221raw);
const v4222 = loadLesson(v4222raw);
const v4223 = loadLesson(v4223raw);
const v4224 = loadLesson(v4224raw);
const v4225 = loadLesson(v4225raw);
const v4226 = loadLesson(v4226raw);
const v4227 = loadLesson(v4227raw);
const v4228 = loadLesson(v4228raw);
const v4229 = loadLesson(v4229raw);
const v4230 = loadLesson(v4230raw);
const v4231 = loadLesson(v4231raw);
const v4232 = loadLesson(v4232raw);
const v4233 = loadLesson(v4233raw);
const v4234 = loadLesson(v4234raw);
const v4235 = loadLesson(v4235raw);
const v4236 = loadLesson(v4236raw);
const v4237 = loadLesson(v4237raw);
const v4238 = loadLesson(v4238raw);
const v4239 = loadLesson(v4239raw);
const v4240 = loadLesson(v4240raw);
const v4241 = loadLesson(v4241raw);
const v431 = loadLesson(v431raw);
const v432 = loadLesson(v432raw);
const v434 = loadLesson(v434raw);
const v435 = loadLesson(v435raw);
const v436 = loadLesson(v436raw);
const v437 = loadLesson(v437raw);
const v438 = loadLesson(v438raw);
const v439 = loadLesson(v439raw);
const v4310 = loadLesson(v4310raw);
const v4311 = loadLesson(v4311raw);
const v4312 = loadLesson(v4312raw);
const v4313 = loadLesson(v4313raw);
const v4314 = loadLesson(v4314raw);
const v4315 = loadLesson(v4315raw);
const v4316 = loadLesson(v4316raw);
const v4317 = loadLesson(v4317raw);
const v441 = loadLesson(v441raw);
const v442 = loadLesson(v442raw);
const v443 = loadLesson(v443raw);
const v444 = loadLesson(v444raw);
const v445 = loadLesson(v445raw);
const v446 = loadLesson(v446raw);
const v447 = loadLesson(v447raw);
const v448 = loadLesson(v448raw);
const v449 = loadLesson(v449raw);
const v4410 = loadLesson(v4410raw);
const v4411 = loadLesson(v4411raw);
const v4412 = loadLesson(v4412raw);
const v4413 = loadLesson(v4413raw);
const v4414 = loadLesson(v4414raw);
const v4415 = loadLesson(v4415raw);
const v4416 = loadLesson(v4416raw);
const v4417 = loadLesson(v4417raw);
const v4418 = loadLesson(v4418raw);
const v4419 = loadLesson(v4419raw);
const v4420 = loadLesson(v4420raw);
const v4421 = loadLesson(v4421raw);
const v4422 = loadLesson(v4422raw);
const v4423 = loadLesson(v4423raw);
const v4424 = loadLesson(v4424raw);
const v4425 = loadLesson(v4425raw);
const v451 = loadLesson(v451raw);
const v452 = loadLesson(v452raw);
const v453 = loadLesson(v453raw);
const v454 = loadLesson(v454raw);
const v455 = loadLesson(v455raw);
const v456 = loadLesson(v456raw);
const v457 = loadLesson(v457raw);
const v458 = loadLesson(v458raw);
const v459 = loadLesson(v459raw);
const v4510 = loadLesson(v4510raw);
const v4511 = loadLesson(v4511raw);
const v4512 = loadLesson(v4512raw);
const v4513 = loadLesson(v4513raw);
const v4514 = loadLesson(v4514raw);
const v4515 = loadLesson(v4515raw);
const v4516 = loadLesson(v4516raw);
const v4517 = loadLesson(v4517raw);
const v4518 = loadLesson(v4518raw);
const v4519 = loadLesson(v4519raw);
const v4520 = loadLesson(v4520raw);
const v4521 = loadLesson(v4521raw);
const v4522 = loadLesson(v4522raw);
const v4523 = loadLesson(v4523raw);
const v511 = loadLesson(v511raw);
const v512 = loadLesson(v512raw);
const v513 = loadLesson(v513raw);
const v514 = loadLesson(v514raw);
const v515 = loadLesson(v515raw);
const v516 = loadLesson(v516raw);
const v517 = loadLesson(v517raw);
const v518 = loadLesson(v518raw);
const v519 = loadLesson(v519raw);
const v5111 = loadLesson(v5111raw);
const v5112 = loadLesson(v5112raw);
const v5113 = loadLesson(v5113raw);
const v5114 = loadLesson(v5114raw);
const v5115 = loadLesson(v5115raw);
const v5116 = loadLesson(v5116raw);
const v5117 = loadLesson(v5117raw);
const v5118 = loadLesson(v5118raw);
const v5119 = loadLesson(v5119raw);
const v5120 = loadLesson(v5120raw);
const v5121 = loadLesson(v5121raw);
const v5122 = loadLesson(v5122raw);
const v5123 = loadLesson(v5123raw);
const v5124 = loadLesson(v5124raw);
const v5125 = loadLesson(v5125raw);
const v5126 = loadLesson(v5126raw);
const v521 = loadLesson(v521raw);
const v522 = loadLesson(v522raw);
const v523 = loadLesson(v523raw);
const v524 = loadLesson(v524raw);
const v525 = loadLesson(v525raw);
const v526 = loadLesson(v526raw);
const v527 = loadLesson(v527raw);
const v528 = loadLesson(v528raw);
const v529 = loadLesson(v529raw);
const v5210 = loadLesson(v5210raw);
const v5211 = loadLesson(v5211raw);
const v5212 = loadLesson(v5212raw);
const v5213 = loadLesson(v5213raw);
const v5214 = loadLesson(v5214raw);
const v5215 = loadLesson(v5215raw);
const v5216 = loadLesson(v5216raw);
const v5217 = loadLesson(v5217raw);
const v5218 = loadLesson(v5218raw);
const v5219 = loadLesson(v5219raw);
const v5220 = loadLesson(v5220raw);
const v5221 = loadLesson(v5221raw);
const v5222 = loadLesson(v5222raw);
const v5223 = loadLesson(v5223raw);
const v5224 = loadLesson(v5224raw);
const v531 = loadLesson(v531raw);
const v532 = loadLesson(v532raw);
const v533 = loadLesson(v533raw);
const v534 = loadLesson(v534raw);
const v535 = loadLesson(v535raw);
const v536 = loadLesson(v536raw);
const v537 = loadLesson(v537raw);
const v538 = loadLesson(v538raw);
const v539 = loadLesson(v539raw);
const v5310 = loadLesson(v5310raw);
const v5311 = loadLesson(v5311raw);
const v5312 = loadLesson(v5312raw);
const v5313 = loadLesson(v5313raw);
const v5314 = loadLesson(v5314raw);
const v5315 = loadLesson(v5315raw);
const v5316 = loadLesson(v5316raw);
const v5317 = loadLesson(v5317raw);
const v5318 = loadLesson(v5318raw);
const v5319 = loadLesson(v5319raw);
const v5320 = loadLesson(v5320raw);
const v5321 = loadLesson(v5321raw);
const v5322 = loadLesson(v5322raw);
const v5323 = loadLesson(v5323raw);
const v541 = loadLesson(v541raw);
const v542 = loadLesson(v542raw);
const v543 = loadLesson(v543raw);
const v544 = loadLesson(v544raw);
const v545 = loadLesson(v545raw);
const v546 = loadLesson(v546raw);
const v547 = loadLesson(v547raw);
const v548 = loadLesson(v548raw);
const v549 = loadLesson(v549raw);
const v5410 = loadLesson(v5410raw);
const v5411 = loadLesson(v5411raw);
const v5412 = loadLesson(v5412raw);
const v5413 = loadLesson(v5413raw);
const v5414 = loadLesson(v5414raw);
const v5415 = loadLesson(v5415raw);
const v5416 = loadLesson(v5416raw);
const v5417 = loadLesson(v5417raw);
const v5418 = loadLesson(v5418raw);
const v5419 = loadLesson(v5419raw);
const v5420 = loadLesson(v5420raw);
const v5421 = loadLesson(v5421raw);
const v5422 = loadLesson(v5422raw);
const v5423 = loadLesson(v5423raw);
const v5424 = loadLesson(v5424raw);
const v5425 = loadLesson(v5425raw);
const v551 = loadLesson(v551raw);
const v552 = loadLesson(v552raw);
const v553 = loadLesson(v553raw);
const v554 = loadLesson(v554raw);
const v555 = loadLesson(v555raw);
const v556 = loadLesson(v556raw);
const v557 = loadLesson(v557raw);
const v558 = loadLesson(v558raw);
const v559 = loadLesson(v559raw);
const v5510 = loadLesson(v5510raw);
const v5511 = loadLesson(v5511raw);
const v5512 = loadLesson(v5512raw);
const v5513 = loadLesson(v5513raw);
const v5514 = loadLesson(v5514raw);
const v5515 = loadLesson(v5515raw);
const v5516 = loadLesson(v5516raw);
const v5517 = loadLesson(v5517raw);
const v5518 = loadLesson(v5518raw);
const v5519 = loadLesson(v5519raw);
const v5520 = loadLesson(v5520raw);
const v5521 = loadLesson(v5521raw);
const v5522 = loadLesson(v5522raw);
const v5523 = loadLesson(v5523raw);
const v5524 = loadLesson(v5524raw);
const v5525 = loadLesson(v5525raw);
// Untyped deep copy, so tests can break the JSON on purpose.
const clone = (x: unknown) => JSON.parse(JSON.stringify(x));

/** Estimated block height of a packed screen (with the pictures drawn inside its blocks). */
const packedHeight = (lesson: Lesson, s: LessonScreen) => {
  const art = pageBlockArt(s.page, visualsFor(lesson.id));
  return s.blocks.reduce((sum, b) => sum + estimateHeight(b, art[b.block_id]) + 24, -24);
};

describe('lesson content', () => {
  it('loads both schema versions and maps them onto path topics', () => {
    expect([v1.schemaVersion, v1.pages.length, v1.finalCheck?.questionIds.length]).toEqual(['1.0', 8, 4]);
    expect([v2.schemaVersion, v2.pages.length, Object.keys(v2.questions).length]).toEqual(['2.0', 16, 21]);
    expect(v2.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE010', 'PAGE012', 'PAGE014', 'PAGE016']);
    expect(v2.finalCheck?.questionIds).toHaveLength(6);
    expect(curriculumTopicId('1.1.1.EP001')).toBe('s1.1.01');
    expect(curriculumTopicId('1-1-2')).toBe('s1.1.02');
    expect(findTopic('s1.1.02')?.topic.title).toBe('The Eight Parts of Speech');
    expect(lessonForTopic('s1.1.02')?.id).toBe('1-1-2');
    expect(lessonForTopic('s1.1.03')?.lessonTitle).toBe('Content Words and Function Words');
    expect(lessonForTopic('s1.1.04')?.lessonTitle).toBe('Open and Closed Word Classes');
    expect(lessonForTopic('s1.1.05')?.lessonTitle).toBe(v5.lessonTitle);
    expect(lessonForTopic('s1.1.06')?.lessonTitle).toBe(v6.lessonTitle);
    expect(lessonForTopic('s1.1.07')?.lessonTitle).toBe(v7.lessonTitle);
    expect(lessonForTopic('s1.1.08')).toBeUndefined();
    expect(curriculumTopicId('1-2-1')).toBe('s1.2.01');
    expect(lessonForTopic('s1.2.01')?.lessonTitle).toBe('Introduction to Nouns');
    expect(lessonForTopic('s1.2.02')?.lessonTitle).toBe('Common and Proper Nouns');
    expect(lessonForTopic('s1.2.03')?.lessonTitle).toBe('Concrete and Abstract Nouns');
    expect(lessonForTopic('s1.2.04')?.lessonTitle).toBe('Collective Nouns');
    expect(lessonForTopic('s1.2.05')?.lessonTitle).toBe('Countable and Uncountable Nouns');
    expect(lessonForTopic('s1.2.06')?.lessonTitle).toBe('Material Nouns');
    expect(lessonForTopic('s1.2.07')?.lessonTitle).toBe('Compound Nouns');
    expect(lessonForTopic('s1.2.08')?.lessonTitle).toBe('Singular and Plural Nouns');
    expect(lessonForTopic('s1.2.09')?.lessonTitle).toBe('Regular and Irregular Plurals');
    expect(curriculumTopicId('1-2-10')).toBe('s1.2.10');
    expect(lessonForTopic('s1.2.10')?.lessonTitle).toBe('Gender of Nouns');
    expect(lessonForTopic('s1.2.11')?.lessonTitle).toBe('Possessive Nouns');
    expect(lessonForTopic('s1.2.12')?.lessonTitle).toBe('Noun Formation and Word Building');
    expect(lessonForTopic('s1.2.13')?.lessonTitle).toBe('Noun Functions in Sentences');
    expect(lessonForTopic('s1.2.14')?.lessonTitle).toBe('Noun Usage and Common Errors');
    expect([v3.pages.length, Object.keys(v3.questions).length, v3.finalCheck?.questionIds.length]).toEqual([15, 18, 6]);
  });

  it('uses only lesson pictures with a transparent background', () => {
    // CLAUDE.md "Lesson artwork": cutouts never keep the mockup's ivory page background.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const art: { opaqueLessonArt(): string[]; webpHasAlpha(buf: Uint8Array): boolean } = require('../../../scripts/art-cutout');
    expect(art.opaqueLessonArt()).toEqual([]);
  });

  it('spots a notch cut into a scene, but not an outlined figure or a framed scene', () => {
    // CLAUDE.md "Lesson artwork" rule 4: art:cutout refuses notched pictures, and --check lists them.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { notchIn, roundCorners } = require('../../../scripts/art-cutout') as {
      notchIn(rgba: Uint8Array, w: number, h: number): { x: number; y: number } | null;
      roundCorners(rgba: Uint8Array, w: number, h: number, r: number): Uint8Array;
    };
    const W = 60, H = 50;
    const image = (paint: (x: number, y: number) => number[] | null) => {
      const rgba = new Uint8Array(W * H * 4);
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) rgba.set(paint(x, y) ?? [0, 0, 0, 0], (y * W + x) * 4);
      return rgba;
    };
    const sky = [120, 200, 240, 255];
    // A sky scene filling the picture, with a painted-out bubble leaving a hole in its lower right.
    const notched = image((x, y) => (x >= 25 && y >= 20 ? null : sky));
    const notch = notchIn(notched, W, H);
    expect(notch && [Math.abs(notch.x - 25) <= 1, Math.abs(notch.y - 20) <= 1]).toEqual([true, true]);
    // The same L shape drawn with a dark outline (a figure, e.g. a stack of books) is not a notch.
    const outlined = image((x, y) => {
      if (x >= 25 && y >= 20) return null;
      return x === 24 || y === 19 || x === 0 || y === 0 || x === W - 1 || y === H - 1 ? [10, 10, 10, 255] : sky;
    });
    expect(notchIn(outlined, W, H)).toBeNull();
    // A framed scene with page margin around it, and one with rounded corners, have no notch.
    const framed = image((x, y) => (x >= 8 && x < W - 8 && y >= 8 && y < H - 8 ? sky : null));
    expect(notchIn(framed, W, H)).toBeNull();
    expect(notchIn(roundCorners(image(() => sky), W, H, 8), W, H)).toBeNull();
  });

  it('removes a plain white mockup page only with --page white, and keeps white inside the outline', () => {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { cutout } = require('../../../scripts/art-cutout') as {
      cutout(rgba: Uint8Array, w: number, h: number, skip?: string[], page?: string): Uint8Array;
    };
    // 5×5 white page with a black ring around one white pixel (a teacup inside its outline).
    const image = () => {
      const rgba = new Uint8Array(5 * 5 * 4).fill(253);
      for (let y = 1; y <= 3; y++)
        for (let x = 1; x <= 3; x++) if (x !== 2 || y !== 2) rgba.set([0, 0, 0, 255], (y * 5 + x) * 4);
      return rgba;
    };
    const alpha = (rgba: Uint8Array, x: number, y: number) => rgba[(y * 5 + x) * 4 + 3];
    const ivory = cutout(image(), 5, 5);
    expect(alpha(ivory, 0, 0)).toBe(253);
    const white = cutout(image(), 5, 5, [], 'white');
    expect([alpha(white, 0, 0), alpha(white, 2, 2)]).toEqual([0, 253]);
    expect(() => cutout(image(), 5, 5, [], 'pink')).toThrow(/Unknown page colour/);
  });

  it('gives every 1.1.3 page a picture', () => {
    const pages = visualsFor('1-1-3')?.pages ?? {};
    expect(v3.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual([]);
  });

  it('converts v1 true/false and multiple-choice questions', () => {
    expect(v1.questions.Q003).toMatchObject({ type: 'true_false', correct: true });
    expect(v1.questions.Q001).toMatchObject({ type: 'multiple_choice', correctIds: ['A'] });
  });

  it('rejects malformed content with the JSON path of the problem', () => {
    const broken = clone(v1raw);
    broken.knowledge_check.questions[1].correct_answers = ['Z'];
    expect(() => loadLesson(broken)).toThrow('$.knowledge_check.questions[1].correct_answers');
    const badPair = clone(v2raw);
    badPair.question_bank[16].correct_pairs[0].right_id = 'R99';
    expect(() => loadLesson(badPair)).toThrow('unknown item R99');
    const overlap = clone(v2raw);
    overlap.assessments.final_assessment.question_ids.push('Q001');
    expect(() => loadLesson(overlap)).toThrow('Q001 is used more than once (dimension check DA001 and the final assessment)');
    // Rule: each taught dimension ends with its own check; the lesson ends with a final check.
    const lateCheck = clone(v3raw);
    lateCheck.assessments.dimension_assessments[1].after_page_id = 'PAGE014';
    expect(() => loadLesson(lateCheck)).toThrow('DA002 must follow PAGE007');
    const noCheck = clone(v3raw);
    delete noCheck.learning_dimensions[2].assessment_id;
    expect(() => loadLesson(noCheck)).toThrow('needs a short assessment after PAGE010');
    const noFinal = clone(v3raw);
    noFinal.assessments.final_assessment.question_ids = [];
    expect(() => loadLesson(noFinal)).toThrow('a lesson needs a final assessment');
    // Rule: a question is asked once. An in-page practice question can't also be in the check after it.
    const twice = clone(v4raw);
    twice.pages[8].content.push({ block_id: 'BLOCK018', type: 'question', question_id: 'Q003' });
    expect(() => loadLesson(twice)).toThrow('Q003 is used more than once (page PAGE009 and dimension check DA003)');
    const badHighlight = clone(v2raw);
    badHighlight.pages[0].content[1].examples[0].highlight = ['cat'];
    expect(() => loadLesson(badHighlight)).toThrow('"cat" is not in the sentence');
  });

  it('every annotated example spells out its sentence', () => {
    const annotations = LESSON_VISUALS['1.1.1.EP001'].annotations ?? {};
    for (const page of v1.pages)
      for (const block of page.content)
        if (block.type === 'example' && annotations[block.block_id])
          expect(annotations[block.block_id].map((a) => a.text).join(' ')).toBe(block.examples[0].sentence);
  });
});

describe('tokenizeSentence', () => {
  it('alternates highlight tones in sentence order and keeps punctuation on the word', () => {
    expect(tokenizeSentence('The happy girl dances.', ['girl', 'happy', 'dances'])).toEqual([
      { text: 'The', tone: null },
      { text: 'happy', tone: 'teal' },
      { text: 'girl', tone: 'salmon' },
      { text: 'dances.', tone: 'teal' },
    ]);
  });

  it('matches fragments with punctuation ("Wow!") and splits sentences', () => {
    expect(tokenizeSentence('Wow! The boy runs.', ['Wow!', 'runs'])[0]).toEqual({ text: 'Wow!', tone: 'teal' });
    const tokens = tokenizeSentence('I drink water. Please water the plant.', ['drink', 'water', 'water', 'plant']);
    expect(tokens.filter((t) => t.tone).map((t) => t.text)).toEqual(['drink', 'water.', 'water', 'plant.']);
    expect(splitTokenSentences(tokens).map((g) => g.map((t) => t.text).join(' '))).toEqual([
      'I drink water.',
      'Please water the plant.',
    ]);
  });

  it('highlights a multi-word phrase as one chip tone', () => {
    // 1.1.6 page 6 highlights the whole subject: "The little squirrel".
    const tones = tokenizeSentence('The little squirrel climbed the tree.', ['The little squirrel']).map((t) => t.tone);
    expect(tones).toEqual(['teal', 'teal', 'teal', null, null, null]);
    // Phrases and single words alternate tones in sentence order.
    expect(tokenizeSentence('Mira opened the wooden box.', ['opened', 'the wooden box']).map((t) => t.tone)).toEqual([
      null,
      'teal',
      'salmon',
      'salmon',
      'salmon',
    ]);
  });

  it('shows a repeated sentence once, with one tone per highlight group', () => {
    const block = v3.pages[10].content[1]; // "The children are playing in the park." ×2
    if (block.type !== 'example') throw new Error('expected example');
    const groups = groupExamples(block.examples);
    expect(groups).toHaveLength(1);
    const tokens = tokenizeGroups(
      groups[0][0].sentence,
      groups[0].map((e) => e.highlight),
    );
    expect(tokens.map((t) => `${t.text}:${t.tone ?? '-'}`).join(' ')).toBe(
      'The:salmon children:teal are:salmon playing:teal in:salmon the:salmon park.:teal',
    );
    expect(highlightList(['The', 'are', 'in', 'the'])).toBe('The, are, in');
    // Different sentences stay separate.
    expect(groupExamples([{ sentence: 'A.' }, { sentence: 'B.' }, { sentence: 'B.' }]).map((g) => g.length)).toEqual([1, 2]);
  });
});

describe('parseList', () => {
  it('picks tiles, question rows, chips or plain rows from the item shape', () => {
    expect(parseList(['Noun – names something.', 'Verb – shows an action or state.'])).toEqual({
      layout: 'tiles',
      entries: [
        { text: 'Noun – names something.', label: 'Noun', detail: 'names something' },
        { text: 'Verb – shows an action or state.', label: 'Verb', detail: 'shows an action or state' },
      ],
    });
    expect(parseList(['People: teacher, mother']).entries[0]).toMatchObject({ label: 'People', detail: 'teacher, mother' });
    expect(parseList(['Does it name something? Noun.']).entries[0]).toMatchObject({ label: 'Does it name something?', detail: 'Noun' });
    expect(parseList(['I, you, he, she, it', 'We, they']).layout).toBe('chips');
    expect(parseList(['Words make sentences.', 'Grammar helps words work together.']).layout).toBe('rows');
  });
});

describe('answers', () => {
  const q = (id: string) => v2.questions[id] as Question;
  it('grades every question type', () => {
    expect(grade(q('Q001'), { kind: 'choice', id: 'A' })).toBe(true);
    expect(grade(q('Q001'), { kind: 'choice', id: 'B' })).toBe(false);
    expect(grade(q('Q010'), { kind: 'bool', value: true })).toBe(true);
    expect(grade(q('Q003'), { kind: 'text', values: ['  Noun. '] })).toBe(true);
    expect(grade(q('Q014'), { kind: 'text', values: ['on'] })).toBe(false);
    const match = q('Q017');
    if (match.type !== 'match_the_pair') throw new Error('expected match');
    expect(grade(match, { kind: 'pairs', pairs: match.pairs })).toBe(true);
    expect(grade(match, { kind: 'pairs', pairs: { ...match.pairs, L1: 'R2', L2: 'R1' } })).toBe(false);
    expect(grade(q('Q001'), undefined)).toBeNull();
    expect(normalizeTyped('“Adverb!”')).toBe('adverb');
  });

  it("gives the verdict once, for the learner's actual answer", () => {
    const authored = 'Correct. Closed classes usually gain new words very rarely.';
    expect(explanationText(authored, true)).toBe('Correct! Closed classes usually gain new words very rarely.');
    expect(explanationText(authored, false)).toBe('Not quite. Closed classes usually gain new words very rarely.');
    expect(explanationText('Correctly placed words help.', true)).toBe('Correct! Correctly placed words help.');
    expect(explanationText('Wow is an interjection.', null)).toBe('Wow is an interjection.');
  });

  it('grades word-list answers in any order', () => {
    const q3 = (id: string) => v3.questions[id] as Question;
    const typed = (s: string) => ({ kind: 'text' as const, values: [s] });
    expect(grade(q3('Q007'), typed('quickly, runs, small, dog'))).toBe(true);
    expect(grade(q3('Q007'), typed('Small dog runs and quickly'))).toBe(true);
    expect(grade(q3('Q007'), typed('small, dog, runs'))).toBe(false);
    expect(grade(q3('Q004'), typed('the, is, in'))).toBe(true);
    expect(grade(q3('Q016'), typed('on, the, has, she'))).toBe(true);
    expect(grade(q3('Q016'), typed('she, has, flowers'))).toBe(false);
  });

  it('scores only graded questions', () => {
    const answers: Record<string, Answer> = { Q016: { kind: 'choice', id: 'B' }, Q018: { kind: 'choice', id: 'A' } };
    expect(score([q('Q016'), q('Q018')], answers)).toEqual({ correct: 1, total: 2 });
  });
});

describe('lessonScreens', () => {
  it('keeps lesson 1.1.1 split into intro + example screens', () => {
    const screens = lessonScreens(v1, visualsFor(v1.id));
    expect(screens.map((s) => `${s.page.page_number}.${s.part}`)).toEqual([
      '1.0', '1.1', '2.0', '2.1', '3.0', '3.1', '4.0', '4.1', '5.0', '5.1', '6.0', '6.1', '7.0', '7.1', '8.0', '8.1',
    ]);
    const [intro, example] = screens;
    expect([intro.blocks.map((b) => b.type), intro.showArt, intro.showTakeaway]).toEqual([['text'], true, false]);
    expect([example.blocks.map((b) => b.type), example.showArt, example.showTakeaway]).toEqual([['example'], false, true]);
    // Page 7 keeps its sentence pictures with the intro and breaks at the explanation.
    expect([screens[12], screens[13]].map((s) => [s.blocks.map((b) => b.type), s.blockPart])).toEqual([
      [['text', 'example'], 'sentences'],
      [['example'], 'explanation'],
    ]);
    // Summary: checklist, then picture + takeaway.
    expect(screens[14]).toMatchObject({ showArt: false, showTakeaway: false });
    expect(screens[15]).toMatchObject({ blocks: [], showArt: true, showTakeaway: true });
  });

  it('packs lesson 1.1.2 so no screen exceeds the height budget', () => {
    const screens = lessonScreens(v2, visualsFor(v2.id));
    for (const s of screens.filter((x) => x.part > 0 && x.blocks.length > 1)) {
      expect(packedHeight(v2, s)).toBeLessThanOrEqual(DEFAULT_BUDGET - titleLines(s.page.title) * 37);
    }
    // A shorter phone gets more screens.
    expect(lessonScreens(v2, visualsFor(v2.id), bodyBudget(667, 20, 0)).length).toBeGreaterThan(screens.length);
    const byPage = (n: number) => screens.filter((s) => s.page.page_number === n).map((s) => s.blocks.map((b) => b.type));
    // Noun page: intro, examples, then the list with the takeaway (takeaway never alone).
    expect(byPage(4)).toEqual([['text'], ['example'], ['list']]);
    expect(screens.filter((s) => s.page.page_number === 4).at(-1)?.showTakeaway).toBe(true);
    // Practice questions are not drawn on screens.
    expect(byPage(15)).toEqual([['text']]);
  });

  it('fits lesson 1.1.3 on screens, splitting tall comparisons', () => {
    const screens = lessonScreens(v3, visualsFor(v3.id));
    for (const s of screens.filter((x) => x.blocks.some((b) => b.type !== 'text'))) {
      const budget = DEFAULT_BUDGET - titleLines(s.page.title) * 37;
      if (s.blockPart === 'all') expect(packedHeight(v3, s)).toBeLessThanOrEqual(budget);
    }
    const byPage = (n: number) => screens.filter((s) => s.page.page_number === n);
    // No intro text: the comparison first, then picture + takeaway.
    expect(byPage(9).map((s) => [s.blocks.map((b) => b.type), s.showArt, s.showTakeaway])).toEqual([
      [['comparison'], false, false],
      [[], true, true],
    ]);
    // Summary: comparison items, then points, then picture + takeaway.
    expect(byPage(15).map((s) => s.blockPart)).toEqual(['items', 'points', 'all']);
    expect(byPage(15).at(-1)).toMatchObject({ blocks: [], showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.1.6 on screens', () => {
    const screens = lessonScreens(v6, visualsFor(v6.id));
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v6, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v6.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE011', 'PAGE014', 'PAGE016', 'PAGE018', 'PAGE020']);
    // Page 3's eight tiles continue on a second screen, split between grid rows; numbering carries on.
    const page3 = screens.filter((s) => s.page.page_number === 3 && s.blocks[0]?.type === 'list').map((s) => s.blocks[0]);
    expect(page3.length).toBeGreaterThan(1);
    const parts = page3.map((b) => (b.type === 'list' ? [b.start, b.items.length, Boolean(b.introduction)] : null));
    expect(parts.every((p) => p && (p[0] as number) % 2 === 0)).toBe(true);
    expect(parts.map((p) => p?.[2])).toEqual([true, ...parts.slice(1).map(() => false)]);
    const all = v6.pages[2].content[0];
    if (all.type !== 'list') throw new Error('expected list');
    expect(splitList(all, 10_000)).toEqual([{ ...all, start: 0 }]);
    expect(grade(v6.questions.Q005, { kind: 'text', values: ['gardener'] })).toBe(true);
  });

  it('fits lesson 1.1.7 on screens, with practice on pages 6 and 17', () => {
    const screens = lessonScreens(v7, visualsFor(v7.id));
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v7, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v7.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE013', 'PAGE015', 'PAGE019']);
    const practice = (n: number) => v7.pages[n - 1].content.flatMap((b) => (b.type === 'question' ? [b.question_id] : []));
    expect([practice(6), practice(17)]).toEqual([['Q019'], ['Q007', 'Q008']]);
    expect(v7.checkpoints.at(-1)?.questionIds).toEqual(['Q006', 'Q016']);
    // "Every adverb must end in -ly." never wraps between "-" and "ly"; hyphenated words are untouched.
    expect(keepSuffixes('Every adverb must end in -ly.')).toBe('Every adverb must end in -\u2060ly.');
    expect(keepSuffixes('a well-known word')).toBe('a well-known word');
  });

  it('fits lesson 1.2.1 on screens, with a check after each dimension and a longer final check', () => {
    const screens = lessonScreens(v21, visualsFor(v21.id));
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v21, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v21.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE008']);
    expect(v21.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    // Word-list answers match in any order.
    expect(grade(v21.questions.Q005, { kind: 'text', values: ['fence and farmer'] })).toBe(true);
    // Every page but the side-by-side comparison has a picture.
    const pages = visualsFor('1-2-1')?.pages ?? {};
    expect(v21.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE007']);
  });

  it('fits lesson 1.2.2 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v22.id);
    const screens = lessonScreens(v22, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v22, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v22.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE007', 'PAGE009']);
    expect(v22.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Both proper nouns, in either order.
    expect(grade(v22.questions.Q010, { kind: 'text', values: ['Leela and Friday'] })).toBe(true);
    // Page 4's dogs are drawn in its comparison cards; every other page has its own picture.
    const pages = visuals?.pages ?? {};
    expect(v22.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE004']);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
  });

  it('fits lesson 1.2.3 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v23.id);
    const screens = lessonScreens(v23, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v23, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v23.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE008']);
    expect(v23.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Both feelings, in either order.
    expect(grade(v23.questions.Q010, { kind: 'text', values: ['fear and hope'] })).toBe(true);
    // Pages 3, 5 and 7 keep their icons in list rows and tinted cards; page 6's pictures sit beside its examples.
    const pages = visuals?.pages ?? {};
    expect(v23.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
    expect(visuals?.exampleArt?.BLOCK012).toHaveLength(2);
  });

  it('fits lesson 1.2.4 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v24.id);
    const screens = lessonScreens(v24, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v24, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v24.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE008']);
    expect(v24.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 3 and 7 keep their pictures in tinted cards; page 8's pictures sit beside its examples.
    const pages = visuals?.pages ?? {};
    expect(v24.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE007', 'PAGE008']);
    // List-led pages show their group picture with the Key Takeaway, after the list.
    for (const id of ['PAGE004', 'PAGE005', 'PAGE006']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect([id, page[page.length - 1].showArt, page[page.length - 1].showTakeaway]).toEqual([id, true, true]);
    }
  });

  it('fits lesson 1.2.5 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v25.id);
    const screens = lessonScreens(v25, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v25, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v25.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE008', 'PAGE009']);
    expect(v25.finalCheck?.questionIds).toEqual(['Q011', 'Q012', 'Q013', 'Q014', 'Q015']);
    // Any container of water counts.
    expect(grade(v25.questions.Q008, { kind: 'text', values: ['bottles'] })).toBe(true);
    // Pages 3, 6 and 7 keep their pictures beside the examples; page 5's icons sit on tinted list rows;
    // page 9's pictures are in its comparison cards.
    const pages = visuals?.pages ?? {};
    expect(v25.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE005', 'PAGE006', 'PAGE007', 'PAGE009']);
    expect(visuals?.comparisonArt?.BLOCK016).toHaveLength(2);
    // The count test's examples (bottles, sand) are drawn with their pictures under the rule.
    const page3 = screens.filter((s) => s.page.page_id === 'PAGE003').flatMap((s) => s.blocks);
    expect(page3.map((b) => b.type)).toEqual(['rule', 'example']);
    expect(pageBlockArt(v25.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
  });

  it('fits lesson 1.2.6 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v26.id);
    const screens = lessonScreens(v26, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v26, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v26.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v26.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Both materials, in either order.
    expect(grade(v26.questions.Q009, { kind: 'text', values: ['concrete and steel'] })).toBe(true);
    // Pages 2, 5 and 6 keep their pictures beside the examples; pages 4 and 7 in their comparison cards.
    const pages = visuals?.pages ?? {};
    expect(v26.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
    expect([visuals?.comparisonArt?.BLOCK008, visuals?.comparisonArt?.BLOCK013].map((a) => a?.length)).toEqual([2, 2]);
  });

  it('fits lesson 1.2.7 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v27.id);
    const screens = lessonScreens(v27, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v27, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v27.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005', 'PAGE007']);
    expect(v27.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Hyphenated answers keep their hyphens; capitals don't matter.
    expect(grade(v27.questions.Q005, { kind: 'text', values: ['Sister-in-law'] })).toBe(true);
    // Pages 2–6 keep their pictures beside the examples; page 7's are in its comparison cards.
    const pages = visuals?.pages ?? {};
    expect(v27.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
    // The main-word rule's examples (teacup, school bus) are drawn with their pictures under the rule.
    expect(pageBlockArt(v27.pages[5], visuals).BLOCK012?.examples).toHaveLength(2);
  });

  it('fits lesson 1.2.8 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v28.id);
    const screens = lessonScreens(v28, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v28, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v28.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007', 'PAGE008']);
    expect(v28.finalCheck?.questionIds).toEqual(['Q010', 'Q011', 'Q012', 'Q013', 'Q014']);
    // Two plural nouns can be typed in either order.
    expect(grade(v28.questions.Q005, { kind: 'text', values: ['biscuits and cakes'] })).toBe(true);
    expect(grade(v28.questions.Q005, { kind: 'text', values: ['cakes'] })).toBe(false);
    // Pages 2 and 4–8 keep their pictures beside the examples; page 3's sisters sit beside the second example.
    const pages = visuals?.pages ?? {};
    expect(v28.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007', 'PAGE008']);
    expect(pageBlockArt(v28.pages[2], visuals).BLOCK006?.examples).toEqual([null, expect.objectContaining({ label: 'Two smiling sisters' })]);
  });

  it('fits lesson 1.2.9 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v29.id);
    const screens = lessonScreens(v29, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v29, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v29.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006', 'PAGE009', 'PAGE010']);
    expect(v29.finalCheck?.questionIds).toEqual(['Q013', 'Q014', 'Q015', 'Q016', 'Q017']);
    expect(grade(v29.questions.Q001, { kind: 'text', values: ['Churches'] })).toBe(true);
    expect(grade(v29.questions.Q001, { kind: 'text', values: ['churchs'] })).toBe(false);
    // Pages 3–7 keep their pictures beside the examples; pages 2 and 10 draw theirs under the rule.
    const pages = visuals?.pages ?? {};
    expect(v29.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
    // The rule's examples on pages 2–6 carry their pictures.
    for (const [i, id] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v29.pages[i], visuals)[id]?.examples).toHaveLength(2);
  });

  it('fits lesson 1.2.10 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v210.id);
    const screens = lessonScreens(v210, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v210, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v210.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006', 'PAGE008']);
    expect(v210.finalCheck?.questionIds).toEqual(['Q011', 'Q012', 'Q013', 'Q014', 'Q015']);
    expect(grade(v210.questions.Q008, { kind: 'text', values: ['Tigress'] })).toBe(true);
    expect(grade(v210.questions.Q008, { kind: 'text', values: ['tigeress'] })).toBe(false);
    // Every page but the comparison has a main picture; page 8's are in its comparison cards.
    const pages = visuals?.pages ?? {};
    expect(v210.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE008']);
    expect(visuals?.comparisonArt?.BLOCK016).toHaveLength(2);
  });

  it('fits lesson 1.2.11 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v211.id);
    const screens = lessonScreens(v211, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v211, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v211.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007', 'PAGE009']);
    expect(v211.finalCheck?.questionIds).toEqual(['Q010', 'Q011', 'Q012', 'Q013', 'Q014']);
    // Typed possessives are compared without apostrophes, straight or curly.
    expect(grade(v211.questions.Q002, { kind: 'text', values: ['Farmer’s'] })).toBe(true);
    expect(grade(v211.questions.Q012, { kind: 'text', values: ["the pilot's"] })).toBe(true);
    // Pages 7 and 9 draw their pictures in the comparison cards; the recap has none.
    const pages = visuals?.pages ?? {};
    expect(v211.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE007', 'PAGE009', 'PAGE010']);
    expect([visuals?.comparisonArt?.BLOCK010, visuals?.comparisonArt?.BLOCK013].map((a) => a?.length)).toEqual([2, 2]);
  });

  it('fits lesson 1.2.12 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v212.id);
    const screens = lessonScreens(v212, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v212, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v212.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006', 'PAGE007', 'PAGE008']);
    expect(v212.finalCheck?.questionIds).toEqual(['Q013', 'Q014', 'Q015', 'Q016', 'Q017']);
    expect(grade(v212.questions.Q011, { kind: 'text', values: ['Ugliness'] })).toBe(true);
    expect(grade(v212.questions.Q011, { kind: 'text', values: ['uglyness'] })).toBe(false);
    // Every page has a picture; list-first pages show theirs with the takeaway.
    const pages = visuals?.pages ?? {};
    expect(v212.pages.filter((p) => !pages[p.page_id]?.art)).toEqual([]);
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.2.13 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v213.id);
    const screens = lessonScreens(v213, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v213, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v213.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
    expect(v213.finalCheck?.questionIds).toEqual(['Q011', 'Q012', 'Q013', 'Q014', 'Q015']);
    // Appositive answers can include or leave out the determiner.
    expect(grade(v213.questions.Q013, { kind: 'text', values: ['Hill station'] })).toBe(true);
    expect(grade(v213.questions.Q013, { kind: 'text', values: ['Mount Abu'] })).toBe(false);
    // Pages 2–6 keep a picture beside each example.
    const pages = visuals?.pages ?? {};
    expect(v213.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006']);
    for (const [i, id] of [[1, 'BLOCK004'], [2, 'BLOCK006'], [3, 'BLOCK008'], [4, 'BLOCK010'], [5, 'BLOCK012']] as const)
      expect(pageBlockArt(v213.pages[i], visuals)[id]?.examples).toHaveLength(2);
  });

  it('fits lesson 1.2.14 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v214.id);
    const screens = lessonScreens(v214, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v214, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v214.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE009']);
    expect(v214.finalCheck?.questionIds).toEqual(['Q010', 'Q011', 'Q012', 'Q013', 'Q014']);
    // Corrections accept the listed alternatives; the original mistake is wrong.
    expect(grade(v214.questions.Q002, { kind: 'text', values: ['My uncle gave me some advice'] })).toBe(true);
    expect(grade(v214.questions.Q002, { kind: 'text', values: ['My uncle gave me two advices.'] })).toBe(false);
    // Every page has a picture; mistake-first pages show theirs with the takeaway.
    const pages = visuals?.pages ?? {};
    expect(v214.pages.filter((p) => !pages[p.page_id]?.art)).toEqual([]);
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.1 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v131.id);
    const screens = lessonScreens(v131, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v131, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v131.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE006', 'PAGE007']);
    expect(v131.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // An antecedent can be named with or without its determiner.
    expect(grade(v131.questions.Q003, { kind: 'text', values: ['The puppies'] })).toBe(true);
    expect(grade(v131.questions.Q003, { kind: 'text', values: ['they'] })).toBe(false);
    // The parcel sits in page 2's comparison; the rule and list pages (5, 7) have no picture.
    expect(pageBlockArt(v131.pages[1], visuals).BLOCK003?.comparison).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v131.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE005', 'PAGE007']);
    // Pages 3, 4 and 6 show their picture under the intro text. On 4 and 6 the example joins the Key Takeaway;
    // page 3's two examples fill their screen, so its takeaway closes the page alone.
    for (const [id, parts] of [['PAGE003', 3], ['PAGE004', 2], ['PAGE006', 2]] as const) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect([id, page.length, page[0].showArt, page[parts - 1].showTakeaway]).toEqual([id, parts, true, true]);
    }
  });

  it('fits lesson 1.3.2 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v132.id);
    const screens = lessonScreens(v132, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v132, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v132.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE006', 'PAGE008']);
    expect(v132.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Typed answers ignore case; the capital-I questions are multiple choice for that reason.
    expect(grade(v132.questions.Q004, { kind: 'text', values: ['Him'] })).toBe(true);
    expect(grade(v132.questions.Q004, { kind: 'text', values: ['he'] })).toBe(false);
    expect(v132.questions.Q008.type).toBe('multiple_choice');
    // Each example keeps its picture beside it, as in the mockup (pages 7 and 8 with the rule's examples).
    for (const [i, id, n] of [[2, 'BLOCK006', 2], [3, 'BLOCK008', 2], [5, 'BLOCK011', 2], [6, 'BLOCK012', 1], [7, 'BLOCK013', 2]] as const)
      expect(pageBlockArt(v132.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(pageBlockArt(v132.pages[4], visuals).BLOCK009?.comparison).toHaveLength(2);
    // Page 2 opens with its list, so the person icons close the page with the takeaway.
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.3 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v133.id);
    const screens = lessonScreens(v133, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v133, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v133.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v133.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v133.questions.Q005, { kind: 'text', values: ['Hers.'] })).toBe(true);
    expect(grade(v133.questions.Q005, { kind: 'text', values: ['her'] })).toBe(false);
    // Typed answers are compared without apostrophes, so the apostrophe questions are multiple choice.
    for (const id of ['Q006', 'Q011']) expect(v133.questions[id].type).toBe('multiple_choice');
    // Every page has a picture except page 6, whose picture sits beside its example; page 5's rule example has one too.
    const pages = visuals?.pages ?? {};
    expect(v133.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE006']);
    expect(pageBlockArt(v133.pages[5], visuals).BLOCK011?.examples).toHaveLength(1);
    expect(pageBlockArt(v133.pages[4], visuals).BLOCK009?.examples).toHaveLength(1);
    // Pages 2 and 5 open with a list or rule, so their picture closes the page with the takeaway.
    for (const id of ['PAGE002', 'PAGE005']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.3.4 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v134.id);
    const screens = lessonScreens(v134, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v134, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v134.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v134.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v134.questions.Q003, { kind: 'text', values: ['Our'] })).toBe(true);
    expect(grade(v134.questions.Q003, { kind: 'text', values: ['ours'] })).toBe(false);
    // Typed answers are compared without apostrophes, so its is only tested with multiple choice.
    expect(v134.questions.Q007.type).toBe('multiple_choice');
    // Pictures sit beside the rule examples (pages 3 and 5), in the comparison (4) and beside the tortoise example (6).
    for (const [i, id, n] of [[2, 'BLOCK004', 2], [4, 'BLOCK006', 2], [5, 'BLOCK008', 1]] as const)
      expect(pageBlockArt(v134.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(pageBlockArt(v134.pages[3], visuals).BLOCK005?.comparison).toHaveLength(2);
    // Page 2 opens with its list, so the pointing boy closes the page with the takeaway.
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.5 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v135.id);
    const screens = lessonScreens(v135, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v135, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v135.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v135.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v135.questions.Q007, { kind: 'text', values: ['Myself.'] })).toBe(true);
    expect(grade(v135.questions.Q007, { kind: 'text', values: ['me'] })).toBe(false);
    // Rule examples (page 3) and the comparison (page 4) keep their pictures; page 2's list has none.
    expect(pageBlockArt(v135.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v135.pages[3], visuals).BLOCK005?.comparison).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v135.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004']);
    // The self-family list fits on one screen with its takeaway.
    expect(screens.filter((s) => s.page.page_id === 'PAGE002')).toHaveLength(1);
  });

  it('fits lesson 1.3.6 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v136.id);
    const screens = lessonScreens(v136, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v136, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v136.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v136.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    // The singer can be a man or a woman.
    for (const answer of ['himself', 'Herself']) expect(grade(v136.questions.Q009, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v136.questions.Q009, { kind: 'text', values: ['themselves'] })).toBe(false);
    // Pictures sit beside each example (pages 2, 3 and 5's rule example) and in page 4's comparison.
    for (const [i, id, n] of [[1, 'BLOCK004', 2], [2, 'BLOCK006', 2], [4, 'BLOCK008', 1]] as const)
      expect(pageBlockArt(v136.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(pageBlockArt(v136.pages[3], visuals).BLOCK007?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.3.7 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v137.id);
    const screens = lessonScreens(v137, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v137, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v137.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE005', 'PAGE006']);
    expect(v137.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v137.questions.Q002, { kind: 'text', values: ['this'] })).toBe(true);
    expect(grade(v137.questions.Q002, { kind: 'text', values: ['That'] })).toBe(false);
    // Pictures sit beside each example (pages 3, 4 and 6) and in page 5's comparison.
    for (const [i, id, n] of [[2, 'BLOCK005', 2], [3, 'BLOCK007', 2], [5, 'BLOCK010', 1]] as const)
      expect(pageBlockArt(v137.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(pageBlockArt(v137.pages[4], visuals).BLOCK008?.comparison).toHaveLength(2);
    // Page 2 opens with its list, so the near/far icons close the page with the takeaway.
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.8 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v138.id);
    const screens = lessonScreens(v138, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v138, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v138.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006']);
    expect(v138.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v138.questions.Q002, { kind: 'text', values: ['who'] })).toBe(true);
    expect(grade(v138.questions.Q002, { kind: 'text', values: ['Whom'] })).toBe(false);
    // Every page but the comparison has a main picture; the comparison draws one per item.
    const pages = visuals?.pages ?? {};
    expect(v138.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE005']);
    expect(pageBlockArt(v138.pages[4], visuals).BLOCK009?.comparison).toHaveLength(2);
    // Page 6 opens with its rule, so the paintings close the page with the takeaway.
    const page6 = screens.filter((s) => s.page.page_id === 'PAGE006');
    expect(page6[page6.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.9 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v139.id);
    const screens = lessonScreens(v139, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v139, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v139.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE005', 'PAGE007']);
    expect(v139.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v139.questions.Q003, { kind: 'text', values: ['Whose'] })).toBe(true);
    expect(grade(v139.questions.Q003, { kind: 'text', values: ['who'] })).toBe(false);
    // Each example keeps its picture beside it (page 6's with the rule), and page 7's comparison draws one per item.
    for (const [i, id, n] of [[1, 'BLOCK004', 2], [2, 'BLOCK006', 1], [3, 'BLOCK008', 1], [4, 'BLOCK010', 1], [5, 'BLOCK011', 1]] as const)
      expect(pageBlockArt(v139.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(pageBlockArt(v139.pages[6], visuals).BLOCK012?.comparison).toHaveLength(2);
    // Pages 3–5 fit their example and takeaway on one screen after the intro.
    for (const id of ['PAGE003', 'PAGE004', 'PAGE005']) expect(screens.filter((s) => s.page.page_id === id)).toHaveLength(2);
  });

  it('fits lesson 1.3.10 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1310.id);
    const screens = lessonScreens(v1310, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1310, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1310.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005', 'PAGE006']);
    expect(v1310.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Either every- word for people is right.
    for (const answer of ['Everyone', 'everybody']) expect(grade(v1310.questions.Q005, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v1310.questions.Q005, { kind: 'text', values: ['Everything'] })).toBe(false);
    // Page 2's list shows as label tiles; the rule's examples on page 3 each keep a picture.
    expect(parseList((v1310.pages[1].content[0] as { items: string[] }).items).layout).toBe('tiles');
    expect(pageBlockArt(v1310.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v1310.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003']);
  });

  it('fits lesson 1.3.11 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1311.id);
    const screens = lessonScreens(v1311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006']);
    expect(v1311.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v1311.questions.Q004, { kind: 'text', values: ['neither'] })).toBe(true);
    expect(grade(v1311.questions.Q004, { kind: 'text', values: ['Either'] })).toBe(false);
    // Rule examples (page 5) keep their pictures and page 6's comparison draws one per item.
    expect(pageBlockArt(v1311.pages[4], visuals).BLOCK009?.examples).toHaveLength(2);
    expect(pageBlockArt(v1311.pages[5], visuals).BLOCK010?.comparison).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v1311.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE005', 'PAGE006']);
  });

  it('fits lesson 1.3.12 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1312.id);
    const screens = lessonScreens(v1312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v1312.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    // Both reciprocal pronouns are accepted, typed in any case.
    for (const answer of ['each other', 'One another']) expect(grade(v1312.questions.Q002, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v1312.questions.Q002, { kind: 'text', values: ['themselves'] })).toBe(false);
    // Typed answers are compared without apostrophes, so each other's is tested with multiple choice.
    expect(v1312.questions.Q003.type).toBe('multiple_choice');
    // Examples on pages 2 and 3 keep their pictures and page 4's comparison draws one per item; page 5 has none.
    expect(pageBlockArt(v1312.pages[1], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v1312.pages[2], visuals).BLOCK006?.examples).toHaveLength(1);
    expect(pageBlockArt(v1312.pages[3], visuals).BLOCK007?.comparison).toHaveLength(2);
    expect(pageBlockArt(v1312.pages[4], visuals)).toEqual({});
  });

  it('fits lesson 1.3.13 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1313.id);
    const screens = lessonScreens(v1313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE007']);
    expect(v1313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The antecedent can be named with or without its determiner.
    for (const answer of ['radio', 'The radio']) expect(grade(v1313.questions.Q008, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v1313.questions.Q008, { kind: 'text', values: ['Nani'] })).toBe(false);
    // Examples keep their picture beside them (page 2's with the rule); page 3's two people sit under the intro instead.
    for (const [i, id, n] of [[1, 'BLOCK003', 2], [4, 'BLOCK008', 1], [5, 'BLOCK010', 1], [6, 'BLOCK012', 2]] as const)
      expect(pageBlockArt(v1313.pages[i], visuals)[id]?.examples).toHaveLength(n);
    expect(screens.find((s) => s.page.page_id === 'PAGE003')).toMatchObject({ part: 0, showArt: true });
    // Page 4 opens with its rule, so Meena and her brother close the page with the takeaway.
    const page4 = screens.filter((s) => s.page.page_id === 'PAGE004');
    expect(page4[page4.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.3.14 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1314.id);
    const screens = lessonScreens(v1314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v1314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v1314.questions.Q011, { kind: 'text', values: ['They'] })).toBe(true);
    expect(grade(v1314.questions.Q011, { kind: 'text', values: ['me'] })).toBe(false);
    // Every page has a picture; pages that open with a mistake card or rule show theirs with the takeaway.
    const pages = visuals?.pages ?? {};
    expect(v1314.pages.filter((p) => !pages[p.page_id]?.art)).toEqual([]);
    for (const id of ['PAGE002', 'PAGE003', 'PAGE004']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.3.15 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1315.id);
    const screens = lessonScreens(v1315, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1315, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1315.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE009']);
    expect(v1315.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Corrections accept the listed alternatives; the original mistake is wrong.
    expect(grade(v1315.questions.Q005, { kind: 'text', values: ['These shoes are too tight for me'] })).toBe(true);
    expect(grade(v1315.questions.Q005, { kind: 'text', values: ['Them shoes are too tight for me.'] })).toBe(false);
    // Its, it's and I/me are only tested with multiple choice.
    for (const id of ['Q001', 'Q002', 'Q003', 'Q010']) expect(v1315.questions[id].type).toBe('multiple_choice');
    // Mistake-first pages show their picture with the takeaway; page 9 has none.
    const pages = visuals?.pages ?? {};
    expect(v1315.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE009']);
    for (const id of ['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006', 'PAGE007', 'PAGE008']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.4.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v141.id)).toBe('s1.4.01');
    expect(lessonForTopic('s1.4.01')?.id).toBe('1-4-1');
    const visuals = visualsFor(v141.id);
    const screens = lessonScreens(v141, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v141, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v141.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v141.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v141.questions.Q011, { kind: 'text', values: ['The'] })).toBe(true);
    expect(grade(v141.questions.Q011, { kind: 'text', values: ['a'] })).toBe(false);
    // Page 2's questions show as question rows with an answer chip.
    expect(parseList((v141.pages[1].content[0] as { items: string[] }).items).layout).toBe('qa');
    expect(pageBlockArt(v141.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
    // Pages that open with a list or rule show their picture with the takeaway.
    for (const id of ['PAGE002', 'PAGE005', 'PAGE006']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.4.2 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v142.id);
    const screens = lessonScreens(v142, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v142, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v142.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v142.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v142.questions.Q003, { kind: 'text', values: ['A'] })).toBe(true);
    expect(grade(v142.questions.Q003, { kind: 'text', values: ['the'] })).toBe(false);
    // Every page has a picture; page 3 opens with its rule, so the mango and chair close it with the takeaway.
    const pages = visuals?.pages ?? {};
    expect(v142.pages.filter((p) => !pages[p.page_id]?.art)).toEqual([]);
    const page3 = screens.filter((s) => s.page.page_id === 'PAGE003');
    expect(page3[page3.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.3 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v143.id);
    const screens = lessonScreens(v143, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v143, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v143.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005', 'PAGE006']);
    expect(v143.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v143.questions.Q009, { kind: 'text', values: ['An'] })).toBe(true);
    expect(grade(v143.questions.Q009, { kind: 'text', values: ['a'] })).toBe(false);
    expect(grade(v143.questions.Q010, { kind: 'text', values: ['a'] })).toBe(true);
    // Each example keeps its picture beside it (pages 2 and 6 with the rule's examples).
    for (const [i, id] of [[1, 'BLOCK003'], [2, 'BLOCK005'], [3, 'BLOCK007'], [5, 'BLOCK010']] as const)
      expect(pageBlockArt(v143.pages[i], visuals)[id]?.examples).toHaveLength(2);
  });

  it('fits lesson 1.4.4 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v144.id);
    const screens = lessonScreens(v144, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v144, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v144.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v144.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v144.questions.Q003, { kind: 'text', values: ['the'] })).toBe(true);
    expect(grade(v144.questions.Q003, { kind: 'text', values: ['A'] })).toBe(false);
    // Pages 1–5 have a main picture; page 6's two examples each keep theirs.
    const pages = visuals?.pages ?? {};
    expect(v144.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE006']);
    expect(pageBlockArt(v144.pages[5], visuals).BLOCK012?.examples).toHaveLength(2);
  });

  it('fits lesson 1.4.5 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v145.id);
    const screens = lessonScreens(v145, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v145, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v145.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
    expect(v145.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011']);
    // Removing the article fixes the sentence; leaving it in doesn't.
    expect(grade(v145.questions.Q010, { kind: 'text', values: ['I like geography more than any other subject'] })).toBe(true);
    expect(grade(v145.questions.Q010, { kind: 'text', values: ['I like the geography more than any other subject.'] })).toBe(false);
    // The rule's two examples on page 2 keep their pictures; page 4's tiles each get an icon.
    expect(pageBlockArt(v145.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    const tiles = parseList((v145.pages[3].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
  });

  it('fits lesson 1.4.6 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v146.id);
    const screens = lessonScreens(v146, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v146, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v146.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE005']);
    expect(v146.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v146.questions.Q008, { kind: 'text', values: ['the'] })).toBe(true);
    expect(grade(v146.questions.Q008, { kind: 'text', values: ['A'] })).toBe(false);
    // Page 4's comparison draws one picture per item; page 2 opens with its rule, so the owls close it.
    expect(pageBlockArt(v146.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.7 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v147.id);
    const screens = lessonScreens(v147, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v147, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v147.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005', 'PAGE006']);
    expect(v147.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Some and any both fit before uncountable juice; a sugar is corrected to some sugar or a unit of sugar.
    for (const answer of ['some', 'Any']) expect(grade(v147.questions.Q005, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v147.questions.Q005, { kind: 'text', values: ['a'] })).toBe(false);
    expect(grade(v147.questions.Q008, { kind: 'text', values: ['Can you lend me a cup of sugar'] })).toBe(true);
    expect(grade(v147.questions.Q008, { kind: 'text', values: ['Can you lend me a sugar?'] })).toBe(false);
    // Page 5's tiles each get an icon; page 6's comparison draws one picture per item.
    const tiles = parseList((v147.pages[4].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v147.pages[5], visuals).BLOCK008?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.4.8 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v148.id);
    const screens = lessonScreens(v148, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v148, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v148.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v148.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v148.questions.Q004, { kind: 'text', values: ['The'] })).toBe(true);
    expect(grade(v148.questions.Q012, { kind: 'text', values: ['My aunt moved to Australia last year'] })).toBe(true);
    expect(grade(v148.questions.Q012, { kind: 'text', values: ['My aunt moved to the Australia last year.'] })).toBe(false);
    // Every page has a picture; page 3 opens with its rule, so its panels close the page with the takeaway.
    const pages = visuals?.pages ?? {};
    expect(v148.pages.filter((p) => !pages[p.page_id]?.art)).toEqual([]);
    const page3 = screens.filter((s) => s.page.page_id === 'PAGE003');
    expect(page3[page3.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.9 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v149.id);
    const screens = lessonScreens(v149, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v149, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v149.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v149.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v149.questions.Q003, { kind: 'text', values: ['These'] })).toBe(true);
    expect(grade(v149.questions.Q003, { kind: 'text', values: ['this'] })).toBe(false);
    for (const answer of ['These oranges are very juicy', 'Those oranges are very juicy.'])
      expect(grade(v149.questions.Q010, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v149.questions.Q010, { kind: 'text', values: ['This oranges are very juicy.'] })).toBe(false);
    // Page 2's rule examples keep their pictures; page 3's row sits under the intro; page 5 opens with its rule, so its
    // picture closes the page.
    expect(pageBlockArt(v149.pages[1], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(screens.find((s) => s.page.page_id === 'PAGE003')).toMatchObject({ part: 0, showArt: true });
    const page5 = screens.filter((s) => s.page.page_id === 'PAGE005');
    expect(page5[page5.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.10 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1410.id);
    const screens = lessonScreens(v1410, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1410, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1410.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v1410.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v1410.questions.Q005, { kind: 'text', values: ['Own'] })).toBe(true);
    for (const answer of ['His car broke down on the highway', 'The car broke down on the highway.'])
      expect(grade(v1410.questions.Q010, { kind: 'text', values: [answer] })).toBe(true);
    // Page 4's mockup picture shows a different example, so it has none; page 6 keeps only the shoes picture.
    const pages = visuals?.pages ?? {};
    expect(v1410.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE004', 'PAGE006']);
    expect(pageBlockArt(v1410.pages[5], visuals).BLOCK011?.examples?.map(Boolean)).toEqual([false, true]);
    // Page 2 opens with its rule, so the umbrella closes the page; page 3's intro line carries the two girls.
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    expect(screens.find((s) => s.page.page_id === 'PAGE003')).toMatchObject({ part: 0, showArt: true });
  });

  it('fits lesson 1.4.11 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1411.id);
    const screens = lessonScreens(v1411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
    expect(v1411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v1411.questions.Q007, { kind: 'text', values: ['No'] })).toBe(true);
    expect(grade(v1411.questions.Q007, { kind: 'text', values: ['any'] })).toBe(false);
    // Pages 2 and 4 keep a picture beside each example; page 3's comparison draws one per item.
    for (const [i, id] of [[1, 'BLOCK003'], [3, 'BLOCK007']] as const)
      expect(pageBlockArt(v1411.pages[i], visuals)[id]?.examples).toHaveLength(2);
    expect(pageBlockArt(v1411.pages[2], visuals).BLOCK005?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.4.12 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1412.id);
    const screens = lessonScreens(v1412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE005']);
    expect(v1412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q003']);
    expect(grade(v1412.questions.Q005, { kind: 'text', values: ['Neither'] })).toBe(true);
    expect(grade(v1412.questions.Q005, { kind: 'text', values: ['either'] })).toBe(false);
    for (const answer of ['Each runner got a medal', 'Every runner got a medal.'])
      expect(grade(v1412.questions.Q012, { kind: 'text', values: [answer] })).toBe(true);
  });

  it('fits lesson 1.4.13 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1413.id);
    const screens = lessonScreens(v1413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v1413.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v1413.questions.Q006, { kind: 'text', values: ['Second'] })).toBe(true);
    expect(grade(v1413.questions.Q006, { kind: 'text', values: ['poetry'] })).toBe(false);
    // Every page has a picture; page 2's rule examples keep theirs and page 5's book closes the page.
    const pages = visuals?.pages ?? {};
    expect(v1413.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002']);
    expect(pageBlockArt(v1413.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    const page5 = screens.filter((s) => s.page.page_id === 'PAGE005');
    expect(page5[page5.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.14 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1414.id);
    const screens = lessonScreens(v1414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE003', 'PAGE004']);
    expect(v1414.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    // Either question word fits a birthday party's day.
    for (const answer of ['What', 'which']) expect(grade(v1414.questions.Q004, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v1414.questions.Q004, { kind: 'text', values: ['Whose'] })).toBe(false);
    // Page 3's mockup picture shows a different example, so it has none.
    const pages = visuals?.pages ?? {};
    expect(v1414.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003']);
  });

  it('fits lesson 1.4.15 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1415.id);
    const screens = lessonScreens(v1415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE003', 'PAGE005']);
    expect(v1415.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v1415.questions.Q006, { kind: 'text', values: ['Both'] })).toBe(true);
    expect(grade(v1415.questions.Q006, { kind: 'text', values: ['all'] })).toBe(false);
    // Pages 3 and 4 keep a picture beside each example; page 5's comparison draws one per item.
    for (const [i, id] of [[2, 'BLOCK006'], [3, 'BLOCK008']] as const)
      expect(pageBlockArt(v1415.pages[i], visuals)[id]?.examples).toHaveLength(2);
    expect(pageBlockArt(v1415.pages[4], visuals).BLOCK010?.comparison).toHaveLength(2);
    // Page 2 opens with its list, so the row of icons closes the page with the takeaway.
    const page2 = screens.filter((s) => s.page.page_id === 'PAGE002');
    expect(page2[page2.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
  });

  it('fits lesson 1.4.16 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v1416.id);
    const screens = lessonScreens(v1416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v1416.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v1416.questions.Q006, { kind: 'text', values: ['Half'] })).toBe(true);
    expect(grade(v1416.questions.Q007, { kind: 'text', values: ['All'] })).toBe(true);
    expect(grade(v1416.questions.Q007, { kind: 'text', values: ['my'] })).toBe(false);
    // Page 2's slots show as label tiles; page 4's examples each keep a picture.
    expect(parseList((v1416.pages[1].content[0] as { items: string[] }).items).layout).toBe('tiles');
    expect(pageBlockArt(v1416.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    for (const id of ['PAGE002', 'PAGE003']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.5.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v151.id)).toBe('s1.5.01');
    expect(lessonForTopic('s1.5.01')?.id).toBe('1-5-1');
    const visuals = visualsFor(v151.id);
    const screens = lessonScreens(v151, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v151, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v151.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v151.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Any adjective meaning 'not loud' fits.
    for (const answer of ['quiet', 'Low', 'soft']) expect(grade(v151.questions.Q010, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v151.questions.Q010, { kind: 'text', values: ['loud'] })).toBe(false);
    // Page 2's questions show as question rows; pages 2–5 open with a card, so their picture closes the page.
    expect(parseList((v151.pages[1].content[0] as { items: string[] }).items).layout).toBe('qa');
    for (const id of ['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005']) {
      const page = screens.filter((s) => s.page.page_id === id);
      expect(page[page.length - 1]).toMatchObject({ showArt: true, showTakeaway: true });
    }
  });

  it('fits lesson 1.5.2 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v152.id);
    const screens = lessonScreens(v152, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v152, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v152.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE003', 'PAGE005']);
    expect(v152.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Any strong adjective for 'very hungry' fits.
    for (const answer of ['Starving', 'famished', 'ravenous']) expect(grade(v152.questions.Q007, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v152.questions.Q007, { kind: 'text', values: ['hungry'] })).toBe(false);
    // Page 2's meaning groups show as tiles, each with an icon; page 3's comparison draws one picture per item.
    const tiles = parseList((v152.pages[1].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v152.pages[2], visuals).BLOCK004?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.5.3 on screens, with a check after each dimension and a longer final check', () => {
    const visuals = visualsFor(v153.id);
    const screens = lessonScreens(v153, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v153, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v153.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v153.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v153.questions.Q008, { kind: 'text', values: ['Lazy'] })).toBe(true);
    expect(grade(v153.questions.Q008, { kind: 'text', values: ['two'] })).toBe(false);
    // Page 4's comparison draws one picture per item; page 2 has no picture.
    expect(pageBlockArt(v153.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v153.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004']);
  });

  it('fits lesson 1.5.9 on screens, with a check after each dimension and a longer final check', () => {
    // 1.5.9 follows 1.5.3: s1.5.04–s1.5.08 were merged into s1.5.03.
    expect(curriculumTopicId(v159.id)).toBe('s1.5.09');
    expect(lessonForTopic('s1.5.09')?.id).toBe('1-5-9');
    const visuals = visualsFor(v159.id);
    const screens = lessonScreens(v159, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v159, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v159.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v159.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v159.questions.Q003, { kind: 'text', values: ['Spanish'] })).toBe(true);
    expect(grade(v159.questions.Q003, { kind: 'text', values: ['Spain'] })).toBe(false);
    expect(grade(v159.questions.Q006, { kind: 'text', values: ['Egyptian'] })).toBe(true);
    expect(grade(v159.questions.Q006, { kind: 'text', values: ['stamps'] })).toBe(false);
    // Page 2's place → adjective pairs show as chips; page 3's two examples each get a picture.
    expect(parseList((v159.pages[1].content[0] as { items: string[] }).items).layout).toBe('chips');
    expect(visuals?.exampleArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v159.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003']);
  });

  it('fits lesson 1.5.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1510.id)).toBe('s1.5.10');
    expect(lessonForTopic('s1.5.10')?.id).toBe('1-5-10');
    const visuals = visualsFor(v1510.id);
    const screens = lessonScreens(v1510, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1510, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1510.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v1510.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    const match = v1510.questions.Q010 as { pairs: Record<string, string> };
    expect(match.pairs).toEqual({ L1: 'R3', L2: 'R1', L3: 'R2' });
    // Page 2's pattern names are too long for tiles; page 4's rule examples and page 5's comparison each get pictures.
    expect(parseList((v1510.pages[1].content[0] as { items: string[] }).items).layout).toBe('rows');
    expect(pageBlockArt(v1510.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v1510.pages[4], visuals).BLOCK007?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.5.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1511.id)).toBe('s1.5.11');
    expect(lessonForTopic('s1.5.11')?.id).toBe('1-5-11');
    const visuals = visualsFor(v1511.id);
    const screens = lessonScreens(v1511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The first dimension runs over four pages, so its check waits until page 5.
    expect(v1511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE005', 'PAGE006']);
    expect(v1511.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v1511.questions.Q003, { kind: 'text', values: ['Tired.'] })).toBe(true);
    expect(grade(v1511.questions.Q003, { kind: 'text', values: ['tiring'] })).toBe(false);
    expect(grade(v1511.questions.Q010, { kind: 'text', values: ['I was very interested in the science fair.'] })).toBe(true);
    expect(grade(v1511.questions.Q010, { kind: 'text', values: ['I was very interesting in the science fair.'] })).toBe(false);
    // Page 4's pairs show as chips; page 5's comparison and page 6's examples each get two pictures.
    expect(parseList((v1511.pages[3].content[0] as { items: string[] }).items).layout).toBe('chips');
    expect(pageBlockArt(v1511.pages[4], visuals).BLOCK006?.comparison).toHaveLength(2);
    expect(pageBlockArt(v1511.pages[5], visuals).BLOCK008?.examples).toHaveLength(2);
  });

  it('fits lesson 1.5.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1512.id)).toBe('s1.5.12');
    expect(lessonForTopic('s1.5.12')?.id).toBe('1-5-12');
    const visuals = visualsFor(v1512.id);
    const screens = lessonScreens(v1512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v1512.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v1512.questions.Q002, { kind: 'text', values: ['Deserted'] })).toBe(true);
    expect(grade(v1512.questions.Q007, { kind: 'text', values: ['heavy'] })).toBe(true);
    // Both 'live' and 'living' fix 'The alive fish'; leaving alive in place does not.
    for (const fixed of ['The live fish swam in the bucket.', 'The living fish swam in the bucket'])
      expect(grade(v1512.questions.Q009, { kind: 'text', values: [fixed] })).toBe(true);
    expect(grade(v1512.questions.Q009, { kind: 'text', values: ['The alive fish swam in the bucket.'] })).toBe(false);
    // Every page but the recap has its own scene; the recap has the pencil.
    const pages = visuals?.pages ?? {};
    expect(v1512.pages.every((p) => pages[p.page_id]?.art)).toBe(true);
  });

  it('fits lesson 1.5.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1513.id)).toBe('s1.5.13');
    expect(lessonForTopic('s1.5.13')?.id).toBe('1-5-13');
    const visuals = visualsFor(v1513.id);
    const screens = lessonScreens(v1513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE005']);
    expect(v1513.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v1513.questions.Q006, { kind: 'text', values: ['Anyone famous'] })).toBe(true);
    expect(grade(v1513.questions.Q006, { kind: 'text', values: ['famous anyone'] })).toBe(false);
    expect(grade(v1513.questions.Q011, { kind: 'text', values: ['We bought a big red umbrella.'] })).toBe(true);
    expect(grade(v1513.questions.Q011, { kind: 'text', values: ['We bought a red big umbrella.'] })).toBe(false);
    // Page 2's eight groups show as tiles, each with an icon.
    const tiles = parseList((v1513.pages[1].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries).toHaveLength(8);
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
  });

  it('fits lesson 1.5.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1514.id)).toBe('s1.5.14');
    expect(lessonForTopic('s1.5.14')?.id).toBe('1-5-14');
    const visuals = visualsFor(v1514.id);
    const screens = lessonScreens(v1514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE005']);
    expect(v1514.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v1514.questions.Q003, { kind: 'text', values: ['For'] })).toBe(true);
    expect(grade(v1514.questions.Q003, { kind: 'text', values: ['of'] })).toBe(false);
    expect(grade(v1514.questions.Q007, { kind: 'text', values: ['to'] })).toBe(true);
    expect(grade(v1514.questions.Q011, { kind: 'text', values: ['Kiran is afraid of the dark.'] })).toBe(true);
    expect(grade(v1514.questions.Q011, { kind: 'text', values: ['Kiran is afraid from the dark.'] })).toBe(false);
    // Page 2's six prepositions show as tiles, each with an icon; pages 3 and 4 each get two pictures.
    const tiles = parseList((v1514.pages[1].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v1514.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v1514.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
  });

  it('fits lesson 1.5.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v1515.id)).toBe('s1.5.15');
    expect(lessonForTopic('s1.5.15')?.id).toBe('1-5-15');
    const visuals = visualsFor(v1515.id);
    const screens = lessonScreens(v1515, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1515, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // Three dimensions, three quick checks.
    expect(v1515.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE005']);
    expect(v1515.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v1515.questions.Q001, { kind: 'text', values: ['Helpful'] })).toBe(true);
    expect(grade(v1515.questions.Q005, { kind: 'text', values: ['nervous'] })).toBe(true);
    expect(grade(v1515.questions.Q005, { kind: 'text', values: ['nerveous'] })).toBe(false);
    expect(grade(v1515.questions.Q010, { kind: 'text', values: ['noisy'] })).toBe(true);
    expect(grade(v1515.questions.Q010, { kind: 'text', values: ['noisey'] })).toBe(false);
    // Page 3's endings show as tiles, each with an icon; pages 2 and 4 each get two pictures.
    const tiles = parseList((v1515.pages[2].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v1515.pages[1], visuals).BLOCK003?.comparison).toHaveLength(2);
    expect(pageBlockArt(v1515.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
  });

  it('fits lesson 1.5.16 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Stage 1.
    expect(curriculumTopicId(v1516.id)).toBe('s1.5.16');
    expect(lessonForTopic('s1.5.16')?.id).toBe('1-5-16');
    const visuals = visualsFor(v1516.id);
    const screens = lessonScreens(v1516, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v1516, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v1516.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE009']);
    expect(v1516.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v1516.questions.Q005, { kind: 'text', values: ['Arjun is interested in astronomy.'] })).toBe(true);
    expect(grade(v1516.questions.Q005, { kind: 'text', values: ['Arjun is interested at astronomy.'] })).toBe(false);
    expect(grade(v1516.questions.Q009, { kind: 'text', values: ['The students were very excited about the trip'] })).toBe(true);
    // Pages 1–8 have mockup pictures; page 9 has no mockup; the checklist has the pencil.
    const pages = visuals?.pages ?? {};
    expect(v1516.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE009']);
  });

  it('fits lesson 2.1.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Stage 2.
    expect(curriculumTopicId(v2101.id)).toBe('s2.1.01');
    expect(lessonForTopic('s2.1.01')?.id).toBe('2-1-1');
    const visuals = visualsFor(v2101.id);
    const screens = lessonScreens(v2101, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2101, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2101.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
    expect(v2101.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2101.questions.Q003, { kind: 'text', values: ['Smiled'] })).toBe(true);
    expect(grade(v2101.questions.Q004, { kind: 'text', values: ['is fixing'] })).toBe(true);
    expect(grade(v2101.questions.Q004, { kind: 'text', values: ['fixing'] })).toBe(false);
    expect(grade(v2101.questions.Q008, { kind: 'text', values: ['whistled'] })).toBe(true);
    // Page 5's kinds are too long for tiles; page 3's rule examples each get a picture; page 5 has none.
    expect(parseList((v2101.pages[4].content[0] as { items: string[] }).items).layout).toBe('rows');
    expect(pageBlockArt(v2101.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2101.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE005']);
  });

  it('fits lesson 2.1.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2102.id)).toBe('s2.1.02');
    expect(lessonForTopic('s2.1.02')?.id).toBe('2-1-2');
    const visuals = visualsFor(v2102.id);
    const screens = lessonScreens(v2102, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2102, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2102.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE005']);
    expect(v2102.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2102.questions.Q001, { kind: 'text', values: ['Building'] })).toBe(true);
    expect(grade(v2102.questions.Q001, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v2102.questions.Q005, { kind: 'text', values: ['will'] })).toBe(true);
    expect(grade(v2102.questions.Q008, { kind: 'text', values: ['landed'] })).toBe(true);
    // Page 3's helper families show as tiles; the three "Forms of" tiles have icons, "Others" (shared with 1.4.1) none.
    const tiles = parseList((v2102.pages[2].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => Boolean(LIST_ICONS[(e.label ?? '').toLowerCase()]))).toEqual([true, true, true, false]);
    expect(pageBlockArt(v2102.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2102.pages[4], visuals).BLOCK007?.comparison).toHaveLength(2);
  });

  it('fits lesson 2.1.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2103.id)).toBe('s2.1.03');
    expect(lessonForTopic('s2.1.03')?.id).toBe('2-1-3');
    const visuals = visualsFor(v2103.id);
    const screens = lessonScreens(v2103, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2103, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The stative dimension runs over pages 3–5, so its check waits until page 5.
    expect(v2103.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005']);
    expect(v2103.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v2103.questions.Q004, { kind: 'text', values: ['Holds'] })).toBe(true);
    expect(grade(v2103.questions.Q004, { kind: 'text', values: ['saris'] })).toBe(false);
    expect(grade(v2103.questions.Q006, { kind: 'text', values: ['buried'] })).toBe(true);
    // Page 3's five groups show as tiles, each with an icon; pages 2 and 4 picture both examples.
    const tiles = parseList((v2103.pages[2].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2103.pages[1], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2103.pages[3], visuals).BLOCK007?.examples).toHaveLength(2);
  });

  it('fits lesson 2.1.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2104.id)).toBe('s2.1.04');
    expect(lessonForTopic('s2.1.04')?.id).toBe('2-1-4');
    const visuals = visualsFor(v2104.id);
    const screens = lessonScreens(v2104, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2104, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2104.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE005']);
    expect(v2104.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v2104.questions.Q002, { kind: 'text', values: ['Grew'] })).toBe(true);
    expect(grade(v2104.questions.Q002, { kind: 'text', values: ['restless'] })).toBe(false);
    expect(grade(v2104.questions.Q007, { kind: 'text', values: ['looked'] })).toBe(true);
    // Page 2's three groups show as tiles, each with an icon; pages 3–5 picture both of their examples or items.
    const tiles = parseList((v2104.pages[1].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2104.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2104.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v2104.pages[4], visuals).BLOCK007?.comparison).toHaveLength(2);
  });

  it('fits lesson 2.1.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2105.id)).toBe('s2.1.05');
    expect(lessonForTopic('s2.1.05')?.id).toBe('2-1-5');
    const visuals = visualsFor(v2105.id);
    const screens = lessonScreens(v2105, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2105, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2105.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004']);
    expect(v2105.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    // The object may be given with or without its determiner.
    for (const answer of ['sandal', 'My sandal']) expect(grade(v2105.questions.Q002, { kind: 'text', values: [answer] })).toBe(true);
    expect(grade(v2105.questions.Q002, { kind: 'text', values: ['goat'] })).toBe(false);
    expect(grade(v2105.questions.Q007, { kind: 'text', values: ['opened'] })).toBe(true);
    expect(grade(v2105.questions.Q007, { kind: 'text', values: ['sneezed'] })).toBe(false);
    // Pages 2 and 3 picture each example; page 4's comparison draws one picture per item.
    expect(pageBlockArt(v2105.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2105.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2105.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
  });

  it('fits lesson 2.1.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2106.id)).toBe('s2.1.06');
    expect(lessonForTopic('s2.1.06')?.id).toBe('2-1-6');
    const visuals = visualsFor(v2106.id);
    const screens = lessonScreens(v2106, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2106, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2106.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006']);
    expect(v2106.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v2106.questions.Q003, { kind: 'text', values: ['Smiled'] })).toBe(true);
    expect(grade(v2106.questions.Q003, { kind: 'text', values: ['smileed'] })).toBe(false);
    expect(grade(v2106.questions.Q006, { kind: 'text', values: ['bought'] })).toBe(true);
    expect(grade(v2106.questions.Q006, { kind: 'text', values: ['buyed'] })).toBe(false);
    expect(grade(v2106.questions.Q009, { kind: 'text', values: ['sung'] })).toBe(true);
    expect(grade(v2106.questions.Q009, { kind: 'text', values: ['sang'] })).toBe(false);
    // Page 5's three patterns show as tiles, each with an icon; page 6 pictures both examples.
    const tiles = parseList((v2106.pages[4].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2106.pages[5], visuals).BLOCK009?.examples).toHaveLength(2);
  });

  it('fits lesson 2.1.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2107.id)).toBe('s2.1.07');
    expect(lessonForTopic('s2.1.07')?.id).toBe('2-1-7');
    const visuals = visualsFor(v2107.id);
    const screens = lessonScreens(v2107, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2107, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2107.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
    expect(v2107.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2107.questions.Q004, { kind: 'text', values: ['Baking'] })).toBe(true);
    expect(grade(v2107.questions.Q004, { kind: 'text', values: ['enjoys'] })).toBe(false);
    expect(grade(v2107.questions.Q008, { kind: 'text', values: ['hopes'] })).toBe(true);
    expect(grade(v2107.questions.Q008, { kind: 'text', values: ['to visit'] })).toBe(false);
    // Page 3's three forms show as tiles, each with an icon; page 5's mockup pictures another example, so it has none.
    const tiles = parseList((v2107.pages[2].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2107.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2107.pages[3], visuals).BLOCK006?.comparison).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2107.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
  });

  it('fits lesson 2.1.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2108.id)).toBe('s2.1.08');
    expect(lessonForTopic('s2.1.08')?.id).toBe('2-1-8');
    const visuals = visualsFor(v2108.id);
    const screens = lessonScreens(v2108, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2108, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The two-meanings dimension runs over pages 3–5, so its check waits until page 5.
    expect(v2108.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005']);
    expect(v2108.finalCheck?.questionIds).toEqual(['Q007', 'Q008', 'Q009', 'Q010', 'Q011']);
    expect(grade(v2108.questions.Q007, { kind: 'text', values: ['I own a red bicycle.'] })).toBe(true);
    expect(grade(v2108.questions.Q007, { kind: 'text', values: ['I am owning a red bicycle.'] })).toBe(false);
    // Pages 2 and 4 picture both examples; page 3's comparison draws one picture per item.
    expect(pageBlockArt(v2108.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2108.pages[2], visuals).BLOCK004?.comparison).toHaveLength(2);
    expect(pageBlockArt(v2108.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
  });

  it('fits lesson 2.1.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2109.id)).toBe('s2.1.09');
    expect(lessonForTopic('s2.1.09')?.id).toBe('2-1-9');
    const visuals = visualsFor(v2109.id);
    const screens = lessonScreens(v2109, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2109, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2109.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE005']);
    expect(v2109.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2109.questions.Q004, { kind: 'text', values: ['Riding'] })).toBe(true);
    expect(grade(v2109.questions.Q004, { kind: 'text', values: ['rideing'] })).toBe(false);
    expect(grade(v2109.questions.Q009, { kind: 'text', values: ['hurries'] })).toBe(true);
    expect(grade(v2109.questions.Q009, { kind: 'text', values: ['hurrys'] })).toBe(false);
    expect(grade(v2109.questions.Q012, { kind: 'text', values: ['eaten'] })).toBe(true);
    // Page 2's five forms show as tiles, each with a verb-form icon shared with 2.1.7.
    const tiles = parseList((v2109.pages[1].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2109.pages[4], visuals).BLOCK010?.examples).toHaveLength(1);
  });

  it('fits lesson 2.1.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2110.id)).toBe('s2.1.10');
    expect(lessonForTopic('s2.1.10')?.id).toBe('2-1-10');
    const visuals = visualsFor(v2110.id);
    const screens = lessonScreens(v2110, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2110, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The second dimension runs over pages 3–5, so its check waits until page 5.
    expect(v2110.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005']);
    expect(v2110.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v2110.questions.Q005, { kind: 'text', values: ['To'] })).toBe(true);
    expect(grade(v2110.questions.Q005, { kind: 'text', values: ['at'] })).toBe(false);
    expect(grade(v2110.questions.Q006, { kind: 'text', values: ['on'] })).toBe(true);
    // Page 2's kinds are too long for tiles; page 4 pictures both examples, page 5 both items.
    expect(parseList((v2110.pages[1].content[0] as { items: string[] }).items).layout).toBe('rows');
    expect(pageBlockArt(v2110.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v2110.pages[4], visuals).BLOCK007?.comparison).toHaveLength(2);
  });

  it('fits lesson 2.1.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2111.id)).toBe('s2.1.11');
    expect(lessonForTopic('s2.1.11')?.id).toBe('2-1-11');
    const visuals = visualsFor(v2111.id);
    const screens = lessonScreens(v2111, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2111, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2111.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v2111.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2111.questions.Q003, { kind: 'text', values: ['To wait'] })).toBe(true);
    expect(grade(v2111.questions.Q003, { kind: 'text', values: ['waiting'] })).toBe(false);
    expect(grade(v2111.questions.Q008, { kind: 'text', values: ['I enjoy reading comics.'] })).toBe(true);
    expect(grade(v2111.questions.Q008, { kind: 'text', values: ['I enjoy to read comics.'] })).toBe(false);
    // Pages 2 and 3 picture both examples; every page has a picture.
    expect(pageBlockArt(v2111.pages[1], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2111.pages[2], visuals).BLOCK006?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2111.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003']);
  });

  it('fits lesson 2.1.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2112.id)).toBe('s2.1.12');
    expect(lessonForTopic('s2.1.12')?.id).toBe('2-1-12');
    const visuals = visualsFor(v2112.id);
    const screens = lessonScreens(v2112, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2112, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2112.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005']);
    expect(v2112.finalCheck?.questionIds).toEqual(['Q006', 'Q007', 'Q008', 'Q009', 'Q010']);
    expect(grade(v2112.questions.Q003, { kind: 'text', values: ['Out'] })).toBe(true);
    expect(grade(v2112.questions.Q003, { kind: 'text', values: ['up'] })).toBe(false);
    expect(grade(v2112.questions.Q006, { kind: 'text', values: ['ran out of'] })).toBe(true);
    expect(grade(v2112.questions.Q006, { kind: 'text', values: ['ran'] })).toBe(false);
    // Page 3's six phrasal verbs show as tiles, each with an icon; page 2's comparison draws one picture per item.
    const tiles = parseList((v2112.pages[2].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
    expect(pageBlockArt(v2112.pages[1], visuals).BLOCK003?.comparison).toHaveLength(2);
    expect(pageBlockArt(v2112.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
  });

  it('fits lesson 2.1.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2113.id)).toBe('s2.1.13');
    expect(lessonForTopic('s2.1.13')?.id).toBe('2-1-13');
    const visuals = visualsFor(v2113.id);
    const screens = lessonScreens(v2113, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2113, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2113.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2113.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v2113.questions.Q005, { kind: 'text', values: ['Made'] })).toBe(true);
    expect(grade(v2113.questions.Q005, { kind: 'text', values: ['did'] })).toBe(false);
    expect(grade(v2113.questions.Q009, { kind: 'text', values: ['Can I borrow your bicycle tomorrow?'] })).toBe(true);
    // Pages 2 and 3 picture each column; pages 4, 6 and 7 picture each example.
    expect(pageBlockArt(v2113.pages[1], visuals).BLOCK003?.comparison).toHaveLength(2);
    expect(pageBlockArt(v2113.pages[2], visuals).BLOCK004?.comparison).toHaveLength(2);
    expect(pageBlockArt(v2113.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2113.pages[5], visuals).BLOCK009?.examples).toHaveLength(2);
    expect(pageBlockArt(v2113.pages[6], visuals).BLOCK011?.examples).toHaveLength(2);
  });

  it('fits lesson 2.1.14 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.1.
    expect(curriculumTopicId(v2114.id)).toBe('s2.1.14');
    expect(lessonForTopic('s2.1.14')?.id).toBe('2-1-14');
    const visuals = visualsFor(v2114.id);
    const screens = lessonScreens(v2114, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2114, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2114.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE008']);
    expect(v2114.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2114.questions.Q002, { kind: 'text', values: ['Yesterday Leela caught a fish.'] })).toBe(true);
    expect(grade(v2114.questions.Q009, { kind: 'text', values: ['Thought'] })).toBe(true);
    expect(grade(v2114.questions.Q009, { kind: 'text', values: ['thinked'] })).toBe(false);
    expect(grade(v2114.questions.Q012, { kind: 'text', values: ['Please pick it up.'] })).toBe(true);
    // Every page, the checklist included, has its own mockup picture.
    const pages = visuals?.pages ?? {};
    expect(v2114.pages.every((p) => pages[p.page_id]?.art)).toBe(true);
  });

  it('fits lesson 2.2.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Chapter 2.2 (Adverbs).
    expect(curriculumTopicId(v2201.id)).toBe('s2.2.01');
    expect(lessonForTopic('s2.2.01')?.id).toBe('2-2-1');
    const visuals = visualsFor(v2201.id);
    const screens = lessonScreens(v2201, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2201, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2201.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2201.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2201.questions.Q003, { kind: 'text', values: ['So'] })).toBe(true);
    expect(grade(v2201.questions.Q003, { kind: 'text', values: ['tiny'] })).toBe(false);
    expect(grade(v2201.questions.Q004, { kind: 'text', values: ['quietly'] })).toBe(true);
    expect(grade(v2201.questions.Q009, { kind: 'text', values: ['tomorrow'] })).toBe(true);
    // Page 6's kinds each ask a question, so they show as question rows ("Manner – how?" → "gently, well").
    const kinds = parseList((v2201.pages[5].content[0] as { items: string[] }).items);
    expect(kinds.layout).toBe('qa');
    expect(kinds.entries[0]).toMatchObject({ label: 'Manner – how?', detail: 'gently, well' });
    expect(parseList((v2201.pages[6].content[0] as { items: string[] }).items).layout).toBe('tiles');
    expect(pageBlockArt(v2201.pages[3], visuals).BLOCK007?.examples).toHaveLength(1);
  });

  it('fits lesson 2.2.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2202.id)).toBe('s2.2.02');
    expect(lessonForTopic('s2.2.02')?.id).toBe('2-2-2');
    const visuals = visualsFor(v2202.id);
    const screens = lessonScreens(v2202, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2202, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2202.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2202.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2202.questions.Q001, { kind: 'text', values: ['Slowly'] })).toBe(true);
    expect(grade(v2202.questions.Q002, { kind: 'text', values: ['well'] })).toBe(true);
    expect(grade(v2202.questions.Q002, { kind: 'text', values: ['good'] })).toBe(false);
    expect(grade(v2202.questions.Q005, { kind: 'text', values: ['We ate our lunch quickly.'] })).toBe(true);
    expect(grade(v2202.questions.Q011, { kind: 'text', values: ['Grandma stirred the milk gently.'] })).toBe(true);
    // Page 2's eight one-word adverbs show as chips; pages 4–6 have no picture (the mockup draws other sentences).
    expect(parseList((v2202.pages[1].content[0] as { items: string[] }).items).layout).toBe('chips');
    const pages = visuals?.pages ?? {};
    expect(v2202.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.2.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2203.id)).toBe('s2.2.03');
    expect(lessonForTopic('s2.2.03')?.id).toBe('2-2-3');
    const visuals = visualsFor(v2203.id);
    const screens = lessonScreens(v2203, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2203, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2203.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2203.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2203.questions.Q001, { kind: 'text', values: ['Later'] })).toBe(true);
    expect(grade(v2203.questions.Q008, { kind: 'text', values: ['already'] })).toBe(true);
    expect(grade(v2203.questions.Q008, { kind: 'text', values: ['yet'] })).toBe(false);
    expect(grade(v2203.questions.Q010, { kind: 'text', values: ['next week'] })).toBe(true);
    // Page 2's nine one-word time adverbs show as chips; page 3's phrases and page 5's rule example have pictures.
    expect(parseList((v2203.pages[1].content[0] as { items: string[] }).items).layout).toBe('chips');
    expect(pageBlockArt(v2203.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2203.pages[4], visuals).BLOCK008?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2203.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE007']);
  });

  it('fits lesson 2.2.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2204.id)).toBe('s2.2.04');
    expect(lessonForTopic('s2.2.04')?.id).toBe('2-2-4');
    const visuals = visualsFor(v2204.id);
    const screens = lessonScreens(v2204, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2204, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2204.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2204.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2204.questions.Q001, { kind: 'text', values: ['Abroad'] })).toBe(true);
    expect(grade(v2204.questions.Q002, { kind: 'text', values: ['After school, we walked home.'] })).toBe(true);
    expect(grade(v2204.questions.Q002, { kind: 'text', values: ['After school, we walked to home.'] })).toBe(false);
    expect(grade(v2204.questions.Q009, { kind: 'text', values: ['somewhere'] })).toBe(true);
    expect(grade(v2204.questions.Q009, { kind: 'text', values: ['anywhere'] })).toBe(false);
    expect(grade(v2204.questions.Q010, { kind: 'text', values: ['away'] })).toBe(true);
    // Page 2's nine one-word place adverbs show as chips; pages 4, 5 and 7 picture each example, page 6 its rule example.
    expect(parseList((v2204.pages[1].content[0] as { items: string[] }).items).layout).toBe('chips');
    for (const [i, id, n] of [[3, 'BLOCK007', 2], [4, 'BLOCK009', 2], [5, 'BLOCK011', 1], [6, 'BLOCK013', 2]] as const)
      expect(pageBlockArt(v2204.pages[i], visuals)[id]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v2204.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2205.id)).toBe('s2.2.05');
    expect(lessonForTopic('s2.2.05')?.id).toBe('2-2-5');
    const visuals = visualsFor(v2205.id);
    const screens = lessonScreens(v2205, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2205, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The position dimension spans three pages (4–6), so its check comes after page 6.
    expect(v2205.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE006', 'PAGE007']);
    expect(v2205.finalCheck?.questionIds).toEqual(['Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v2205.questions.Q003, { kind: 'text', values: ['Sometimes'] })).toBe(true);
    expect(grade(v2205.questions.Q006, { kind: 'text', values: ['We are always hungry after swimming.'] })).toBe(true);
    expect(grade(v2205.questions.Q006, { kind: 'text', values: ['We always are hungry after swimming.'] })).toBe(false);
    expect(grade(v2205.questions.Q008, { kind: 'text', values: ['three times a day'] })).toBe(true);
    expect(grade(v2205.questions.Q010, { kind: 'text', values: ['My brother often plays cricket.'] })).toBe(true);
    expect(grade(v2205.questions.Q011, { kind: 'text', values: ['always'] })).toBe(true);
    // Page 2's scale shows as tiles, top to bottom ("always" / "every time" … "never" / "not at any time").
    const scale = parseList((v2205.pages[1].content[0] as { items: string[] }).items);
    expect(scale.layout).toBe('tiles');
    expect(scale.entries.map((e) => e.label)).toEqual(['always', 'usually', 'often', 'sometimes', 'rarely, seldom', 'hardly ever', 'never']);
    expect(pageBlockArt(v2205.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2205.pages[6], visuals).BLOCK009?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2205.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE007']);
  });

  it('fits lesson 2.2.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2206.id)).toBe('s2.2.06');
    expect(lessonForTopic('s2.2.06')?.id).toBe('2-2-6');
    const visuals = visualsFor(v2206.id);
    const screens = lessonScreens(v2206, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2206, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2206.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2206.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2206.questions.Q001, { kind: 'text', values: ['Rather'] })).toBe(true);
    expect(grade(v2206.questions.Q006, { kind: 'text', values: ['Are you old enough to drive?'] })).toBe(true);
    expect(grade(v2206.questions.Q006, { kind: 'text', values: ['Are you enough old to drive?'] })).toBe(false);
    expect(grade(v2206.questions.Q009, { kind: 'text', values: ['enough'] })).toBe(true);
    expect(grade(v2206.questions.Q009, { kind: 'text', values: ['too'] })).toBe(false);
    expect(grade(v2206.questions.Q010, { kind: 'text', values: ['almost'] })).toBe(true);
    // Page 2's scale shows as tiles, weakest first ("slightly, a bit" / "a little" … "completely, totally").
    const scale = parseList((v2206.pages[1].content[0] as { items: string[] }).items);
    expect(scale.layout).toBe('tiles');
    expect(scale.entries.map((e) => e.label)).toEqual([
      'slightly, a bit',
      'fairly, quite',
      'rather',
      'very, really',
      'extremely',
      'almost',
      'completely, totally',
    ]);
    expect(pageBlockArt(v2206.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2206.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004']);
  });

  it('fits lesson 2.2.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2207.id)).toBe('s2.2.07');
    expect(lessonForTopic('s2.2.07')?.id).toBe('2-2-7');
    const visuals = visualsFor(v2207.id);
    const screens = lessonScreens(v2207, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2207, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2207.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2207.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2207.questions.Q003, { kind: 'text', values: ['Certainly'] })).toBe(true);
    expect(grade(v2207.questions.Q005, { kind: 'text', values: ['He probably won’t come today.'] })).toBe(true);
    expect(grade(v2207.questions.Q005, { kind: 'text', values: ["He won't probably come today."] })).toBe(false);
    expect(grade(v2207.questions.Q009, { kind: 'text', values: ['definitely'] })).toBe(true);
    expect(grade(v2207.questions.Q009, { kind: 'text', values: ['probably'] })).toBe(false);
    expect(grade(v2207.questions.Q011, { kind: 'text', values: ['They will definitely come to the match.'] })).toBe(true);
    // Page 2's scale shows as tiles, surest first ("definitely, certainly" / "I'm sure" … "perhaps, maybe").
    const scale = parseList((v2207.pages[1].content[0] as { items: string[] }).items);
    expect(scale.layout).toBe('tiles');
    expect(scale.entries.map((e) => e.label)).toEqual(['definitely, certainly', 'surely', 'probably', 'possibly', 'perhaps, maybe']);
    expect(pageBlockArt(v2207.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2207.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE007']);
  });

  it('fits lesson 2.2.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2208.id)).toBe('s2.2.08');
    expect(lessonForTopic('s2.2.08')?.id).toBe('2-2-8');
    const visuals = visualsFor(v2208.id);
    const screens = lessonScreens(v2208, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2208, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2208.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2208.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2208.questions.Q002, { kind: 'text', values: ['All night'] })).toBe(true);
    expect(grade(v2208.questions.Q005, { kind: 'text', values: ['My sister still plays with dolls.'] })).toBe(true);
    expect(grade(v2208.questions.Q005, { kind: 'text', values: ['My sister plays still with dolls.'] })).toBe(false);
    expect(grade(v2208.questions.Q007, { kind: 'text', values: ['no longer'] })).toBe(true);
    expect(grade(v2208.questions.Q007, { kind: 'text', values: ['still'] })).toBe(false);
    expect(grade(v2208.questions.Q012, { kind: 'text', values: ['still'] })).toBe(true);
    // Page 2's words show as tiles ("briefly" / "for a short time" … "permanently, forever").
    const words = parseList((v2208.pages[1].content[0] as { items: string[] }).items);
    expect(words.layout).toBe('tiles');
    expect(words.entries.map((e) => e.label)).toEqual(['briefly', 'for a while', 'all day, all night', 'temporarily', 'permanently, forever']);
    expect(pageBlockArt(v2208.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2208.pages[5], visuals).BLOCK010?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2208.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE006']);
  });

  it('fits lesson 2.2.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2209.id)).toBe('s2.2.09');
    expect(lessonForTopic('s2.2.09')?.id).toBe('2-2-9');
    const visuals = visualsFor(v2209.id);
    const screens = lessonScreens(v2209, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2209, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2209.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2209.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2209.questions.Q004, { kind: 'text', values: ['To buy mangoes'] })).toBe(true);
    expect(grade(v2209.questions.Q009, { kind: 'text', values: ['I opened the window to let in fresh air.'] })).toBe(true);
    expect(grade(v2209.questions.Q009, { kind: 'text', values: ['I opened the window for let in fresh air.'] })).toBe(false);
    expect(grade(v2209.questions.Q011, { kind: 'text', values: ['accidentally'] })).toBe(true);
    // Page 2's result words show as tiles ("therefore" / "for that reason (formal)" …).
    const words = parseList((v2209.pages[1].content[0] as { items: string[] }).items);
    expect(words.layout).toBe('tiles');
    expect(words.entries.map((e) => e.label)).toEqual(['therefore', "that's why", 'as a result', 'for that reason']);
    expect(pageBlockArt(v2209.pages[2], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(pageBlockArt(v2209.pages[3], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(pageBlockArt(v2209.pages[6], visuals).BLOCK013?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK011).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2209.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2210.id)).toBe('s2.2.10');
    expect(lessonForTopic('s2.2.10')?.id).toBe('2-2-10');
    const visuals = visualsFor(v2210.id);
    const screens = lessonScreens(v2210, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2210, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2210.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2210.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2210.questions.Q002, { kind: 'text', values: ['where'] })).toBe(true);
    expect(grade(v2210.questions.Q002, { kind: 'text', values: ['When'] })).toBe(false);
    expect(grade(v2210.questions.Q004, { kind: 'text', values: ['old'] })).toBe(true);
    expect(grade(v2210.questions.Q009, { kind: 'text', values: ['Why'] })).toBe(true);
    expect(grade(v2210.questions.Q011, { kind: 'text', values: ['How'] })).toBe(true);
    // Pages 2 and 4 show their question words as tiles ("When?" / "time: at noon, on Friday" …).
    for (const [i, labels] of [
      [1, ['When?', 'Where?', 'Why?', 'How?']],
      [3, ['How often?', 'How long?', 'How far?', 'How old?', 'How soon?']],
    ] as const) {
      const list = parseList((v2210.pages[i].content[0] as { items: string[] }).items);
      expect(list.layout).toBe('tiles');
      expect(list.entries.map((e) => e.label)).toEqual(labels);
    }
    // The dash after the question word makes it a tile's label, not a question row's ("– time: …" chip).
    expect(parseList(['When? – time: at noon, on Friday']).entries[0]).toMatchObject({ label: 'When?', detail: 'time: at noon, on Friday' });
    expect(pageBlockArt(v2210.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK009).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2210.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2211.id)).toBe('s2.2.11');
    expect(lessonForTopic('s2.2.11')?.id).toBe('2-2-11');
    const visuals = visualsFor(v2211.id);
    const screens = lessonScreens(v2211, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2211, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2211.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2211.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2211.questions.Q001, { kind: 'text', values: ['Where'] })).toBe(true);
    expect(grade(v2211.questions.Q002, { kind: 'text', values: ['why'] })).toBe(true);
    expect(grade(v2211.questions.Q002, { kind: 'text', values: ['when'] })).toBe(false);
    expect(grade(v2211.questions.Q009, { kind: 'text', values: ['when'] })).toBe(true);
    expect(grade(v2211.questions.Q011, { kind: 'text', values: ['when'] })).toBe(true);
    expect(pageBlockArt(v2211.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2211.pages[5], visuals).BLOCK008?.examples).toHaveLength(1);
    expect(pageBlockArt(v2211.pages[6], visuals).BLOCK010?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2211.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE004', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2212.id)).toBe('s2.2.12');
    expect(lessonForTopic('s2.2.12')?.id).toBe('2-2-12');
    const visuals = visualsFor(v2212.id);
    const screens = lessonScreens(v2212, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2212, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2212.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2212.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2212.questions.Q002, { kind: 'text', values: ['Especially'] })).toBe(true);
    expect(grade(v2212.questions.Q007, { kind: 'text', values: ['too'] })).toBe(true);
    expect(grade(v2212.questions.Q007, { kind: 'text', values: ['also'] })).toBe(false);
    expect(grade(v2212.questions.Q009, { kind: 'text', values: ['mainly'] })).toBe(true);
    expect(grade(v2212.questions.Q011, { kind: 'text', values: ['Ali also speaks Arabic.'] })).toBe(true);
    expect(grade(v2212.questions.Q011, { kind: 'text', values: ['Ali speaks also Arabic.'] })).toBe(false);
    // Page 2's focus words show as tiles ("only, just" / "nothing or nobody else" …).
    const words = parseList((v2212.pages[1].content[0] as { items: string[] }).items);
    expect(words.layout).toBe('tiles');
    expect(words.entries.map((e) => e.label)).toEqual(['only, just', 'even', 'also, too, as well', 'especially, particularly', 'mainly, mostly']);
    expect(pageBlockArt(v2212.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2212.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    expect(pageBlockArt(v2212.pages[6], visuals).BLOCK009?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2212.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2213.id)).toBe('s2.2.13');
    expect(lessonForTopic('s2.2.13')?.id).toBe('2-2-13');
    const visuals = visualsFor(v2213.id);
    const screens = lessonScreens(v2213, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2213, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2213.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2213.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2213.questions.Q002, { kind: 'text', values: ['Unfortunately'] })).toBe(true);
    expect(grade(v2213.questions.Q002, { kind: 'text', values: ['closed'] })).toBe(false);
    expect(grade(v2213.questions.Q009, { kind: 'text', values: ['surprisingly'] })).toBe(true);
    // Page 2's sentence adverbs show as tiles ("luckily, fortunately" / "good news" …).
    const words = parseList((v2213.pages[1].content[0] as { items: string[] }).items);
    expect(words.layout).toBe('tiles');
    expect(words.entries.map((e) => e.label)).toEqual([
      'luckily, fortunately',
      'unfortunately, sadly',
      'surprisingly',
      'hopefully',
      'clearly, obviously',
      'honestly, frankly',
    ]);
    expect(pageBlockArt(v2213.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2213.pages[6], visuals).BLOCK009?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK008).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2213.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2214.id)).toBe('s2.2.14');
    expect(lessonForTopic('s2.2.14')?.id).toBe('2-2-14');
    const visuals = visualsFor(v2214.id);
    const screens = lessonScreens(v2214, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2214, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2214.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2214.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2214.questions.Q005, { kind: 'text', values: ['Our class went to the planetarium on Friday.'] })).toBe(true);
    expect(grade(v2214.questions.Q005, { kind: 'text', values: ['Our class went on Friday to the planetarium.'] })).toBe(false);
    expect(grade(v2214.questions.Q009, { kind: 'text', values: ['She reads stories to her son every night.'] })).toBe(true);
    expect(grade(v2214.questions.Q011, { kind: 'text', values: ['Suddenly'] })).toBe(true);
    // Page 2's three homes show as tiles ("Front" / "sentence adverbs, perhaps and maybe …").
    const homes = parseList((v2214.pages[1].content[0] as { items: string[] }).items);
    expect(homes.layout).toBe('tiles');
    expect(homes.entries.map((e) => e.label)).toEqual(['Front', 'Middle', 'End']);
    expect(pageBlockArt(v2214.pages[5], visuals).BLOCK008?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2214.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE006']);
  });

  it('fits lesson 2.2.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2215.id)).toBe('s2.2.15');
    expect(lessonForTopic('s2.2.15')?.id).toBe('2-2-15');
    const visuals = visualsFor(v2215.id);
    const screens = lessonScreens(v2215, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2215, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2215.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2215.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2215.questions.Q003, { kind: 'text', values: ['good'] })).toBe(true);
    expect(grade(v2215.questions.Q003, { kind: 'text', values: ['well'] })).toBe(false);
    expect(grade(v2215.questions.Q009, { kind: 'text', values: ['Shreya sings very well.'] })).toBe(true);
    expect(grade(v2215.questions.Q009, { kind: 'text', values: ['Shreya sings very good.'] })).toBe(false);
    // Page 6's look-alike pairs hold two pairs per item, so they read as full rows, not label + detail tiles.
    const pairs = parseList((v2215.pages[5].content[0] as { items: string[] }).items);
    expect(pairs.layout).toBe('rows');
    expect(pairs.entries[0].text).toBe('hard – with effort; hardly – almost not');
    expect(pageBlockArt(v2215.pages[4], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(pageBlockArt(v2215.pages[5], visuals).BLOCK011?.examples).toHaveLength(1);
    expect(pageBlockArt(v2215.pages[6], visuals).BLOCK012?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2215.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.2.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2216.id)).toBe('s2.2.16');
    expect(lessonForTopic('s2.2.16')?.id).toBe('2-2-16');
    const visuals = visualsFor(v2216.id);
    const screens = lessonScreens(v2216, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2216, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The spelling dimension spans pages 2–4, so its check comes after page 4.
    expect(v2216.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE007']);
    expect(v2216.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2216.questions.Q001, { kind: 'text', values: ['easily'] })).toBe(true);
    expect(grade(v2216.questions.Q001, { kind: 'text', values: ['easyly'] })).toBe(false);
    expect(grade(v2216.questions.Q009, { kind: 'text', values: ['truly'] })).toBe(true);
    expect(grade(v2216.questions.Q009, { kind: 'text', values: ['truely'] })).toBe(false);
    expect(grade(v2216.questions.Q011, { kind: 'text', values: ['simply'] })).toBe(true);
    // Pages 2 and 3's word pairs show as chips ("quick → quickly"); page 4's spelling changes read as rows.
    expect(parseList((v2216.pages[1].content[0] as { items: string[] }).items).layout).toBe('chips');
    expect(parseList((v2216.pages[2].content[0] as { items: string[] }).items).layout).toBe('chips');
    expect(parseList((v2216.pages[3].content[0] as { items: string[] }).items).layout).toBe('rows');
    expect(pageBlockArt(v2216.pages[2], visuals).BLOCK006?.examples).toHaveLength(1);
    expect(pageBlockArt(v2216.pages[4], visuals).BLOCK010?.examples).toHaveLength(2);
    expect(pageBlockArt(v2216.pages[5], visuals).BLOCK013?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2216.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.2.17 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.2: seven common-mistake pages and a checklist (nine pages).
    expect(curriculumTopicId(v2217.id)).toBe('s2.2.17');
    expect(lessonForTopic('s2.2.17')?.id).toBe('2-2-17');
    const visuals = visualsFor(v2217.id);
    const screens = lessonScreens(v2217, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2217, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2217.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE008']);
    expect(v2217.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v2217.questions.Q002, { kind: 'text', values: ['Please speak quietly in the library.'] })).toBe(true);
    expect(grade(v2217.questions.Q002, { kind: 'text', values: ['Please speak quiet in the library.'] })).toBe(false);
    expect(grade(v2217.questions.Q004, { kind: 'text', values: ['My father reads the newspaper every morning.'] })).toBe(true);
    expect(grade(v2217.questions.Q010, { kind: 'text', values: ['Mohan plays the guitar nicely.'] })).toBe(true);
    // Every page has its own mockup picture except the checklist, which uses the shared pencil.
    const pages = visuals?.pages ?? {};
    expect(v2217.pages.every((p) => pages[p.page_id]?.art)).toBe(true);
  });

  it('fits lesson 2.3.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Chapter 2.3 (subject–verb agreement).
    expect(curriculumTopicId(v231.id)).toBe('s2.3.01');
    expect(lessonForTopic('s2.3.01')?.id).toBe('2-3-1');
    const visuals = visualsFor(v231.id);
    const screens = lessonScreens(v231, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v231, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v231.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v231.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v231.questions.Q002, { kind: 'text', values: ['are'] })).toBe(true);
    expect(grade(v231.questions.Q002, { kind: 'text', values: ['is'] })).toBe(false);
    expect(grade(v231.questions.Q006, { kind: 'text', values: ['our neighbours'] })).toBe(true);
    expect(grade(v231.questions.Q006, { kind: 'text', values: ['Sundays'] })).toBe(false);
    expect(grade(v231.questions.Q009, { kind: 'text', values: ['were'] })).toBe(true);
    expect(grade(v231.questions.Q011, { kind: 'text', values: ['Our teacher gives us homework every day.'] })).toBe(true);
    expect(grade(v231.questions.Q011, { kind: 'text', values: ['Our teacher give us homework every day.'] })).toBe(false);
    // Page 2 pictures each column: one bell, then two bells.
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v231.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003']);
  });

  it('fits lesson 2.3.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v232.id)).toBe('s2.3.02');
    expect(lessonForTopic('s2.3.02')?.id).toBe('2-3-2');
    const visuals = visualsFor(v232.id);
    const screens = lessonScreens(v232, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v232, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v232.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v232.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v232.questions.Q002, { kind: 'text', values: ['live'] })).toBe(true);
    expect(grade(v232.questions.Q002, { kind: 'text', values: ['lives'] })).toBe(false);
    expect(grade(v232.questions.Q005, { kind: 'text', values: ['You were right about the weather.'] })).toBe(true);
    expect(grade(v232.questions.Q005, { kind: 'text', values: ['You was right about the weather.'] })).toBe(false);
    expect(grade(v232.questions.Q007, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v232.questions.Q010, { kind: 'text', values: ['My shorts are in the washing machine.'] })).toBe(true);
    expect(grade(v232.questions.Q011, { kind: 'text', values: ['have'] })).toBe(true);
    // Pages 2, 3 and 7 picture each example; page 5 each column.
    expect(pageBlockArt(v232.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v232.pages[2], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v232.pages[6], visuals).BLOCK011?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK008).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v232.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE007']);
  });

  it('fits lesson 2.3.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v233.id)).toBe('s2.3.03');
    expect(lessonForTopic('s2.3.03')?.id).toBe('2-3-3');
    const visuals = visualsFor(v233.id);
    const screens = lessonScreens(v233, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v233, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v233.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v233.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v233.questions.Q002, { kind: 'text', values: ['play'] })).toBe(true);
    expect(grade(v233.questions.Q002, { kind: 'text', values: ['plays'] })).toBe(false);
    expect(grade(v233.questions.Q009, { kind: 'text', values: ['Ravi and his sister walk to school.'] })).toBe(true);
    expect(grade(v233.questions.Q009, { kind: 'text', values: ['Ravi and his sister walks to school.'] })).toBe(false);
    expect(grade(v233.questions.Q011, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v233.questions.Q011, { kind: 'text', values: ['are'] })).toBe(false);
    // Page 5 pictures only its "one meal" column (the idli plate).
    expect(visuals?.comparisonArt?.BLOCK008?.map((a) => a !== null)).toEqual([false, true]);
    const pages = visuals?.pages ?? {};
    expect(v233.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
  });

  it('fits lesson 2.3.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v234.id)).toBe('s2.3.04');
    expect(lessonForTopic('s2.3.04')?.id).toBe('2-3-4');
    const visuals = visualsFor(v234.id);
    const screens = lessonScreens(v234, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v234, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v234.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v234.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v234.questions.Q002, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v234.questions.Q002, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v234.questions.Q007, { kind: 'text', values: ['The company is moving its office to Pune.'] })).toBe(true);
    expect(grade(v234.questions.Q007, { kind: 'text', values: ['The company is moving their office to Pune.'] })).toBe(false);
    expect(grade(v234.questions.Q009, { kind: 'text', values: ['are'] })).toBe(true);
    // Pages 3 and 5 picture each example; page 4 each column.
    expect(pageBlockArt(v234.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v234.pages[4], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v234.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE004', 'PAGE005']);
  });

  it('fits lesson 2.3.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v235.id)).toBe('s2.3.05');
    expect(lessonForTopic('s2.3.05')?.id).toBe('2-3-5');
    const visuals = visualsFor(v235.id);
    const screens = lessonScreens(v235, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v235, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // The plural-words dimension is one page (4); the "of" dimension runs pages 5–7.
    expect(v235.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE007']);
    expect(v235.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v235.questions.Q002, { kind: 'text', values: ['has'] })).toBe(true);
    expect(grade(v235.questions.Q002, { kind: 'text', values: ['have'] })).toBe(false);
    expect(grade(v235.questions.Q006, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v235.questions.Q006, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v235.questions.Q009, { kind: 'text', values: ['Everybody is ready for the photo.'] })).toBe(true);
    expect(grade(v235.questions.Q009, { kind: 'text', values: ['Everybody are ready for the photo.'] })).toBe(false);
    // Pages 2, 4 and 5 picture each rule example; page 6 each column.
    expect(pageBlockArt(v235.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v235.pages[3], visuals).BLOCK007?.examples).toHaveLength(2);
    expect(pageBlockArt(v235.pages[4], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK009).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v235.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.3.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v236.id)).toBe('s2.3.06');
    expect(lessonForTopic('s2.3.06')?.id).toBe('2-3-6');
    const visuals = visualsFor(v236.id);
    const screens = lessonScreens(v236, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v236, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v236.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v236.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v236.questions.Q002, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v236.questions.Q002, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v236.questions.Q005, { kind: 'text', values: ['Each of the girls has a ribbon.'] })).toBe(true);
    expect(grade(v236.questions.Q005, { kind: 'text', values: ['Each of the girls have a ribbon.'] })).toBe(false);
    expect(grade(v236.questions.Q009, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v236.questions.Q011, { kind: 'text', values: ['Every child in the class wants a turn.'] })).toBe(true);
    // Pages 2 and 4 picture each rule example; page 7 each column.
    expect(pageBlockArt(v236.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v236.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK009).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v236.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE007']);
  });

  it('fits lesson 2.3.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v237.id)).toBe('s2.3.07');
    expect(lessonForTopic('s2.3.07')?.id).toBe('2-3-7');
    const visuals = visualsFor(v237.id);
    const screens = lessonScreens(v237, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v237, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v237.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v237.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v237.questions.Q002, { kind: 'text', values: ['was'] })).toBe(true);
    expect(grade(v237.questions.Q002, { kind: 'text', values: ['were'] })).toBe(false);
    expect(grade(v237.questions.Q006, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v237.questions.Q009, { kind: 'text', values: ['The luggage is in the car.'] })).toBe(true);
    expect(grade(v237.questions.Q009, { kind: 'text', values: ['The luggage are in the car.'] })).toBe(false);
    expect(grade(v237.questions.Q012, { kind: 'text', values: ['makes'] })).toBe(true);
    // Pages 2, 4, 5 and 6 picture each example; page 7 each column.
    expect(pageBlockArt(v237.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v237.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v237.pages[4], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(pageBlockArt(v237.pages[5], visuals).BLOCK009?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK010).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v237.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.3.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v238.id)).toBe('s2.3.08');
    expect(lessonForTopic('s2.3.08')?.id).toBe('2-3-8');
    const visuals = visualsFor(v238.id);
    const screens = lessonScreens(v238, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v238, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v238.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v238.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v238.questions.Q002, { kind: 'text', values: ['are'] })).toBe(true);
    expect(grade(v238.questions.Q002, { kind: 'text', values: ['is'] })).toBe(false);
    expect(grade(v238.questions.Q009, { kind: 'text', values: ['A fork or a spoon is next to your plate.'] })).toBe(true);
    expect(grade(v238.questions.Q009, { kind: 'text', values: ['A fork or a spoon are next to your plate.'] })).toBe(false);
    expect(grade(v238.questions.Q011, { kind: 'text', values: ['has'] })).toBe(true);
    // Pages 4 and 7 picture each example.
    expect(pageBlockArt(v238.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v238.pages[6], visuals).BLOCK009?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v238.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE004', 'PAGE007']);
  });

  it('fits lesson 2.3.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v239.id)).toBe('s2.3.09');
    expect(lessonForTopic('s2.3.09')?.id).toBe('2-3-9');
    const visuals = visualsFor(v239.id);
    const screens = lessonScreens(v239, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v239, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v239.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v239.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v239.questions.Q003, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v239.questions.Q003, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v239.questions.Q006, { kind: 'text', values: ['Neither Tom nor Ali eats meat.'] })).toBe(true);
    expect(grade(v239.questions.Q006, { kind: 'text', values: ["Neither Tom nor Ali doesn't eat meat."] })).toBe(false);
    expect(grade(v239.questions.Q009, { kind: 'text', values: ['was'] })).toBe(true);
    // Page 5 pictures each example; page 7 each column.
    expect(pageBlockArt(v239.pages[4], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK008).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v239.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE005', 'PAGE007']);
  });

  it('fits lesson 2.3.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2310.id)).toBe('s2.3.10');
    expect(lessonForTopic('s2.3.10')?.id).toBe('2-3-10');
    const visuals = visualsFor(v2310.id);
    const screens = lessonScreens(v2310, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2310, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2310.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2310.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2310.questions.Q002, { kind: 'text', values: ['were'] })).toBe(true);
    expect(grade(v2310.questions.Q002, { kind: 'text', values: ['was'] })).toBe(false);
    expect(grade(v2310.questions.Q006, { kind: 'text', values: ['There are three apples on the table.'] })).toBe(true);
    expect(grade(v2310.questions.Q006, { kind: 'text', values: ["There's three apples on the table."] })).toBe(false);
    expect(grade(v2310.questions.Q009, { kind: 'text', values: ['is'] })).toBe(true);
    // Page 2 pictures both rule examples; page 7 only the students (its sugar example has no matching drawing).
    expect(pageBlockArt(v2310.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(visuals?.exampleArt?.BLOCK009?.map((a) => a !== null)).toEqual([true, false]);
    const pages = visuals?.pages ?? {};
    expect(v2310.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.3.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2311.id)).toBe('s2.3.11');
    expect(lessonForTopic('s2.3.11')?.id).toBe('2-3-11');
    const visuals = visualsFor(v2311.id);
    const screens = lessonScreens(v2311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2311.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2311.questions.Q002, { kind: 'text', values: ['are'] })).toBe(true);
    expect(grade(v2311.questions.Q002, { kind: 'text', values: ['is'] })).toBe(false);
    expect(grade(v2311.questions.Q006, { kind: 'text', values: ['One of my shoes is missing.'] })).toBe(true);
    expect(grade(v2311.questions.Q006, { kind: 'text', values: ['One of my shoes are missing.'] })).toBe(false);
    expect(grade(v2311.questions.Q010, { kind: 'text', values: ['plays'] })).toBe(true);
    // Pages 2, 3 and 7 picture each example; page 4 each column.
    expect(pageBlockArt(v2311.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2311.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2311.pages[6], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2311.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE007']);
  });

  it('fits lesson 2.3.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2312.id)).toBe('s2.3.12');
    expect(lessonForTopic('s2.3.12')?.id).toBe('2-3-12');
    const visuals = visualsFor(v2312.id);
    const screens = lessonScreens(v2312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2312.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2312.questions.Q003, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v2312.questions.Q003, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v2312.questions.Q005, { kind: 'text', values: ['Twenty kilograms is the limit for each bag.'] })).toBe(true);
    expect(grade(v2312.questions.Q005, { kind: 'text', values: ['Twenty kilograms are the limit for each bag.'] })).toBe(false);
    expect(grade(v2312.questions.Q007, { kind: 'text', values: ['equals'] })).toBe(true);
    expect(grade(v2312.questions.Q012, { kind: 'text', values: ['The Arabian Nights is full of wonderful stories.'] })).toBe(true);
    // Pages 2 and 4 picture each example; page 3 only the Philippines; page 5 only the coins column.
    expect(pageBlockArt(v2312.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2312.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(visuals?.exampleArt?.BLOCK004?.map((a) => a !== null)).toEqual([true, false]);
    expect(visuals?.comparisonArt?.BLOCK007?.map((a) => a !== null)).toEqual([false, true]);
    const pages = visuals?.pages ?? {};
    expect(v2312.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE007']);
  });

  it('fits lesson 2.3.13 on screens, with a check after each dimension and a longer final check', () => {
    // Seven pages; the third dimension (the only one who) is a single page.
    expect(curriculumTopicId(v2313.id)).toBe('s2.3.13');
    expect(lessonForTopic('s2.3.13')?.id).toBe('2-3-13');
    const visuals = visualsFor(v2313.id);
    const screens = lessonScreens(v2313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v2313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2313.questions.Q002, { kind: 'text', values: ['grow'] })).toBe(true);
    expect(grade(v2313.questions.Q002, { kind: 'text', values: ['grows'] })).toBe(false);
    expect(grade(v2313.questions.Q009, { kind: 'text', values: ['I know a shop that sells fresh coconuts.'] })).toBe(true);
    expect(grade(v2313.questions.Q009, { kind: 'text', values: ['I know a shop that sell fresh coconuts.'] })).toBe(false);
    expect(grade(v2313.questions.Q012, { kind: 'text', values: ['has'] })).toBe(true);
    // Pages 2 and 3 picture each example; page 5 each column.
    expect(pageBlockArt(v2313.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2313.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2313.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE005']);
  });

  it('fits lesson 2.3.14 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.3; its final check has six questions.
    expect(curriculumTopicId(v2314.id)).toBe('s2.3.14');
    expect(lessonForTopic('s2.3.14')?.id).toBe('2-3-14');
    const visuals = visualsFor(v2314.id);
    const screens = lessonScreens(v2314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    expect(grade(v2314.questions.Q006, { kind: 'text', values: ['is'] })).toBe(true);
    expect(grade(v2314.questions.Q006, { kind: 'text', values: ['are'] })).toBe(false);
    expect(grade(v2314.questions.Q009, { kind: 'text', values: ['The flowers in the vase are beautiful.'] })).toBe(true);
    expect(grade(v2314.questions.Q009, { kind: 'text', values: ['The flowers in the vase is beautiful.'] })).toBe(false);
    expect(grade(v2314.questions.Q012, { kind: 'text', values: ['makes'] })).toBe(true);
    // Pages 2–7 picture each rule example.
    expect(pageBlockArt(v2314.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2314.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(pageBlockArt(v2314.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v2314.pages[4], visuals).BLOCK007?.examples).toHaveLength(2);
    expect(pageBlockArt(v2314.pages[5], visuals).BLOCK008?.examples).toHaveLength(2);
    expect(pageBlockArt(v2314.pages[6], visuals).BLOCK009?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2314.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Chapter 2.4 (sentence construction): nine pages; the building-blocks dimension runs 6–8.
    expect(curriculumTopicId(v241.id)).toBe('s2.4.01');
    expect(lessonForTopic('s2.4.01')?.id).toBe('2-4-1');
    const visuals = visualsFor(v241.id);
    const screens = lessonScreens(v241, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v241, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v241.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE008']);
    expect(v241.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v241.questions.Q007, { kind: 'text', values: ['his cows'] })).toBe(true);
    expect(grade(v241.questions.Q007, { kind: 'text', values: ['The farmer'] })).toBe(false);
    expect(grade(v241.questions.Q011, { kind: 'text', values: ['climbed'] })).toBe(true);
    expect(grade(v241.questions.Q011, { kind: 'text', values: ['tree'] })).toBe(false);
    expect(pageBlockArt(v241.pages[2], visuals).BLOCK006?.examples).toHaveLength(1);
    // The mockups cover pages 1–5; page 4 is a list, and pages 6–8 have no mockup.
    const pages = visuals?.pages ?? {};
    expect(v241.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE004', 'PAGE006', 'PAGE007', 'PAGE008']);
  });

  it('fits lesson 2.4.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v242.id)).toBe('s2.4.02');
    expect(lessonForTopic('s2.4.02')?.id).toBe('2-4-2');
    const visuals = visualsFor(v242.id);
    const screens = lessonScreens(v242, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v242, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v242.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v242.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v242.questions.Q001, { kind: 'text', values: ['the children in the back row'] })).toBe(true);
    expect(grade(v242.questions.Q001, { kind: 'text', values: ['the children'] })).toBe(false);
    expect(grade(v242.questions.Q004, { kind: 'text', values: ['elephant'] })).toBe(true);
    expect(grade(v242.questions.Q005, { kind: 'text', values: ['chopped'] })).toBe(true);
    expect(grade(v242.questions.Q007, { kind: 'text', values: ['my aunt'] })).toBe(true);
    expect(grade(v242.questions.Q007, { kind: 'text', values: ['On Fridays'] })).toBe(false);
    expect(grade(v242.questions.Q010, { kind: 'text', values: ['tells funny stories'] })).toBe(true);
    // Page 3 pictures each example; page 6 its rule example.
    expect(pageBlockArt(v242.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v242.pages[5], visuals).BLOCK009?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v242.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE006']);
  });

  it('fits lesson 2.4.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v243.id)).toBe('s2.4.03');
    expect(lessonForTopic('s2.4.03')?.id).toBe('2-4-3');
    const visuals = visualsFor(v243.id);
    const screens = lessonScreens(v243, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v243, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v243.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v243.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v243.questions.Q001, { kind: 'text', values: ['a woolly scarf'] })).toBe(true);
    expect(grade(v243.questions.Q001, { kind: 'text', values: ['Grandma'] })).toBe(false);
    expect(grade(v243.questions.Q009, { kind: 'text', values: ['their project'] })).toBe(true);
    expect(grade(v243.questions.Q012, { kind: 'text', values: ['a new captain'] })).toBe(true);
    // Page 3 pictures each example, page 5 its rule example; pages 4 and 6 each column.
    expect(pageBlockArt(v243.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v243.pages[4], visuals).BLOCK006?.examples).toHaveLength(1);
    expect([visuals?.comparisonArt?.BLOCK005, visuals?.comparisonArt?.BLOCK008].map((a) => a?.length)).toEqual([2, 2]);
    const pages = visuals?.pages ?? {};
    expect(v243.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.4.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v244.id)).toBe('s2.4.04');
    expect(lessonForTopic('s2.4.04')?.id).toBe('2-4-4');
    const visuals = visualsFor(v244.id);
    const screens = lessonScreens(v244, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v244, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v244.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v244.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v244.questions.Q001, { kind: 'text', values: ['the photos'] })).toBe(true);
    expect(grade(v244.questions.Q001, { kind: 'text', values: ['her friends'] })).toBe(false);
    expect(grade(v244.questions.Q002, { kind: 'text', values: ['Grandpa'] })).toBe(true);
    expect(grade(v244.questions.Q009, { kind: 'text', values: ['She offered her guest a biscuit.'] })).toBe(true);
    expect(grade(v244.questions.Q009, { kind: 'text', values: ['She offered a biscuit her guest.'] })).toBe(false);
    expect(grade(v244.questions.Q010, { kind: 'text', values: ['me'] })).toBe(true);
    // Pages 2 and 3 picture their one example (rule and example blocks); page 7 each example.
    expect(pageBlockArt(v244.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(pageBlockArt(v244.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(pageBlockArt(v244.pages[6], visuals).BLOCK009?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v244.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v245.id)).toBe('s2.4.05');
    expect(lessonForTopic('s2.4.05')?.id).toBe('2-4-5');
    const visuals = visualsFor(v245.id);
    const screens = lessonScreens(v245, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v245, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v245.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v245.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v245.questions.Q001, { kind: 'text', values: ['a chef'] })).toBe(true);
    expect(grade(v245.questions.Q001, { kind: 'text', values: ['Our new neighbour'] })).toBe(false);
    expect(grade(v245.questions.Q005, { kind: 'text', values: ['to fly a plane'] })).toBe(true);
    expect(grade(v245.questions.Q009, { kind: 'text', values: ['very quiet'] })).toBe(true);
    // Page 2 pictures each column; pages 3 and 5–7 have no matching mockup drawing.
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v245.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v246.id)).toBe('s2.4.06');
    expect(lessonForTopic('s2.4.06')?.id).toBe('2-4-6');
    const visuals = visualsFor(v246.id);
    const screens = lessonScreens(v246, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v246, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v246.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v246.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v246.questions.Q001, { kind: 'text', values: ['leader'] })).toBe(true);
    expect(grade(v246.questions.Q001, { kind: 'text', values: ['Rohan'] })).toBe(false);
    expect(grade(v246.questions.Q006, { kind: 'text', values: ['The noise made the neighbours angry.'] })).toBe(true);
    expect(grade(v246.questions.Q006, { kind: 'text', values: ['The noise made angry the neighbours.'] })).toBe(false);
    expect(grade(v246.questions.Q009, { kind: 'text', values: ['sleepy'] })).toBe(true);
    // Pages 2, 3 and 5 picture each example, pages 4 and 6 their rule example; page 7 each column.
    expect(pageBlockArt(v246.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v246.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v246.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(pageBlockArt(v246.pages[4], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v246.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK009).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v246.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v247.id)).toBe('s2.4.07');
    expect(lessonForTopic('s2.4.07')?.id).toBe('2-4-7');
    const visuals = visualsFor(v247.id);
    const screens = lessonScreens(v247, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v247, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v247.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v247.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v247.questions.Q001, { kind: 'text', values: ['on the hill'] })).toBe(true);
    expect(grade(v247.questions.Q001, { kind: 'text', values: ['The house'] })).toBe(false);
    expect(grade(v247.questions.Q005, { kind: 'text', values: ['We gave the cake with chocolate icing to the children.'] })).toBe(true);
    expect(grade(v247.questions.Q005, { kind: 'text', values: ['We gave the cake to the children with chocolate icing.'] })).toBe(false);
    expect(grade(v247.questions.Q009, { kind: 'text', values: ['holding the trophy'] })).toBe(true);
    // Only pages 1, 3 and the recap match the mockup's drawings.
    const pages = visuals?.pages ?? {};
    expect(v247.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v248.id)).toBe('s2.4.08');
    expect(lessonForTopic('s2.4.08')?.id).toBe('2-4-8');
    const visuals = visualsFor(v248.id);
    const screens = lessonScreens(v248, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v248, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v248.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v248.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2 is the five-pattern list; every other page has its own mockup picture.
    const pages = visuals?.pages ?? {};
    expect(v248.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002']);
  });

  it('fits lesson 2.4.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v249.id)).toBe('s2.4.09');
    expect(lessonForTopic('s2.4.09')?.id).toBe('2-4-9');
    const visuals = visualsFor(v249.id);
    const screens = lessonScreens(v249, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v249, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v249.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v249.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v249.questions.Q008, { kind: 'text', values: ['roared'] })).toBe(true);
    expect(grade(v249.questions.Q008, { kind: 'text', values: ['crowd'] })).toBe(false);
    // Page 5 pictures each column, page 6 each example.
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
    expect(pageBlockArt(v249.pages[5], visuals).BLOCK008?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v249.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.4.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2410.id)).toBe('s2.4.10');
    expect(lessonForTopic('s2.4.10')?.id).toBe('2-4-10');
    const visuals = visualsFor(v2410.id);
    const screens = lessonScreens(v2410, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2410, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2410.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2410.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2410.questions.Q003, { kind: 'text', values: ['my banana'] })).toBe(true);
    expect(grade(v2410.questions.Q003, { kind: 'text', values: ['The monkey'] })).toBe(false);
    expect(grade(v2410.questions.Q009, { kind: 'text', values: ['Ramesh cleaned the windows.'] })).toBe(true);
    expect(grade(v2410.questions.Q009, { kind: 'text', values: ['The windows cleaned Ramesh.'] })).toBe(false);
    expect(grade(v2410.questions.Q010, { kind: 'text', values: ['my uncle'] })).toBe(true);
    // Page 2 pictures each column; every other page has its own scene.
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2410.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002']);
  });

  it('fits lesson 2.4.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2411.id)).toBe('s2.4.11');
    expect(lessonForTopic('s2.4.11')?.id).toBe('2-4-11');
    const visuals = visualsFor(v2411.id);
    const screens = lessonScreens(v2411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2411.questions.Q003, { kind: 'text', values: ['very muddy'] })).toBe(true);
    expect(grade(v2411.questions.Q003, { kind: 'text', values: ['The road'] })).toBe(false);
    expect(grade(v2411.questions.Q005, { kind: 'text', values: ['My brothers are good swimmers.'] })).toBe(true);
    expect(grade(v2411.questions.Q005, { kind: 'text', values: ['My brothers are good swimmer.'] })).toBe(false);
    expect(grade(v2411.questions.Q010, { kind: 'text', values: ['are turning'] })).toBe(true);
    // Pages 2, 3 and 6 picture their examples; page 4 each column.
    expect(pageBlockArt(v2411.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(pageBlockArt(v2411.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2411.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2411.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE006']);
  });

  it('fits lesson 2.4.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2412.id)).toBe('s2.4.12');
    expect(lessonForTopic('s2.4.12')?.id).toBe('2-4-12');
    const visuals = visualsFor(v2412.id);
    const screens = lessonScreens(v2412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2412.questions.Q005, { kind: 'text', values: ['I wrote a poem and read it to my class.'] })).toBe(true);
    expect(grade(v2412.questions.Q005, { kind: 'text', values: ['I wrote a poem and read my class it.'] })).toBe(false);
    expect(grade(v2412.questions.Q009, { kind: 'text', values: ['Ravi showed the photo to his friends.'] })).toBe(true);
    // Pages 2, 3, 5 and 6 picture their examples.
    expect(pageBlockArt(v2412.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(pageBlockArt(v2412.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v2412.pages[4], visuals).BLOCK007?.examples).toHaveLength(2);
    expect(pageBlockArt(v2412.pages[5], visuals).BLOCK008?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2412.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE005', 'PAGE006']);
  });

  it('fits lesson 2.4.13 on screens, with a check after each dimension and a longer final check', () => {
    // The verb-group dimension spans pages 2–4; the last dimension is page 7 alone.
    expect(curriculumTopicId(v2413.id)).toBe('s2.4.13');
    expect(lessonForTopic('s2.4.13')?.id).toBe('2-4-13');
    const visuals = visualsFor(v2413.id);
    const screens = lessonScreens(v2413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE007']);
    expect(v2413.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2413.questions.Q003, { kind: 'text', values: ['fascinating'] })).toBe(true);
    expect(grade(v2413.questions.Q003, { kind: 'text', values: ['the museum'] })).toBe(false);
    expect(grade(v2413.questions.Q007, { kind: 'text', values: ['The rain left the playground muddy.'] })).toBe(true);
    expect(grade(v2413.questions.Q007, { kind: 'text', values: ['The rain left muddy the playground.'] })).toBe(false);
    expect(grade(v2413.questions.Q012, { kind: 'text', values: ['the baby'] })).toBe(true);
    // Pages 2–4 and 7 picture each example, page 6 its one; page 5 each column.
    for (const [i, block, n] of [[1, 'BLOCK003', 2], [2, 'BLOCK004', 2], [3, 'BLOCK005', 2], [5, 'BLOCK007', 1], [6, 'BLOCK008', 2]] as const)
      expect(pageBlockArt(v2413.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2413.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.14 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.4.
    expect(curriculumTopicId(v2414.id)).toBe('s2.4.14');
    expect(lessonForTopic('s2.4.14')?.id).toBe('2-4-14');
    const visuals = visualsFor(v2414.id);
    const screens = lessonScreens(v2414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2414.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2414.questions.Q005, { kind: 'text', values: ['Rarely do we eat out on weekdays.'] })).toBe(true);
    expect(grade(v2414.questions.Q005, { kind: 'text', values: ['Rarely we eat out on weekdays.'] })).toBe(false);
    expect(grade(v2414.questions.Q010, { kind: 'text', values: ['can'] })).toBe(true);
    expect(grade(v2414.questions.Q010, { kind: 'text', values: ['do'] })).toBe(false);
    // Pages 4, 6 and 7's mockup sentences differ from the lesson's, so they have no picture.
    expect(pageBlockArt(v2414.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2414.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2415.id)).toBe('s2.4.15');
    expect(lessonForTopic('s2.4.15')?.id).toBe('2-4-15');
    const visuals = visualsFor(v2415.id);
    const screens = lessonScreens(v2415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2415.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2415.questions.Q003, { kind: 'text', values: ['Grandpa reads the newspaper every morning.'] })).toBe(true);
    expect(grade(v2415.questions.Q003, { kind: 'text', values: ['Grandpa the newspaper reads every morning.'] })).toBe(false);
    expect(grade(v2415.questions.Q007, { kind: 'text', values: ["I don't know what this word means."] })).toBe(true);
    expect(grade(v2415.questions.Q012, { kind: 'text', values: ['Mum takes a walk every evening.'] })).toBe(true);
    // Pages 3, 5, 6 and 7 picture their examples.
    for (const [i, block, n] of [[2, 'BLOCK004', 1], [4, 'BLOCK007', 2], [5, 'BLOCK009', 1], [6, 'BLOCK011', 2]] as const)
      expect(pageBlockArt(v2415.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v2415.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2416.id)).toBe('s2.4.16');
    expect(lessonForTopic('s2.4.16')?.id).toBe('2-4-16');
    const visuals = visualsFor(v2416.id);
    const screens = lessonScreens(v2416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2416.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2416.questions.Q003, { kind: 'text', values: ['did'] })).toBe(true);
    expect(grade(v2416.questions.Q003, { kind: 'text', values: ['do'] })).toBe(false);
    expect(grade(v2416.questions.Q005, { kind: 'text', values: ['Where did you put my glasses?'] })).toBe(true);
    expect(grade(v2416.questions.Q005, { kind: 'text', values: ['Where you put my glasses?'] })).toBe(false);
    expect(grade(v2416.questions.Q009, { kind: 'text', values: ['does'] })).toBe(true);
    expect(grade(v2416.questions.Q010, { kind: 'text', values: ['Why is the shop closed?'] })).toBe(true);
    // Pages 3, 4, 5 and 7's mockup sentences differ from the lesson's, so they have no picture.
    expect(pageBlockArt(v2416.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2416.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2416.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.4.17 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.4.
    expect(curriculumTopicId(v2417.id)).toBe('s2.4.17');
    expect(lessonForTopic('s2.4.17')?.id).toBe('2-4-17');
    const visuals = visualsFor(v2417.id);
    const screens = lessonScreens(v2417, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2417, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2417.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2417.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(grade(v2417.questions.Q006, { kind: 'text', values: ["We didn't see anybody in the park."] })).toBe(true);
    expect(grade(v2417.questions.Q006, { kind: 'text', values: ["We didn't see nobody in the park."] })).toBe(false);
    expect(grade(v2417.questions.Q012, { kind: 'text', values: ["Grandpa doesn't drink coffee."] })).toBe(true);
    expect(grade(v2417.questions.Q012, { kind: 'text', values: ["Grandpa doesn't drinks coffee."] })).toBe(false);
    // Pages 2, 4 and 7 picture each example; every other page has its own picture.
    expect(pageBlockArt(v2417.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(pageBlockArt(v2417.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    expect(pageBlockArt(v2417.pages[6], visuals).BLOCK009?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v2417.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE004', 'PAGE007']);
  });

  it('fits lesson 2.5.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Chapter 2.5.
    expect(curriculumTopicId(v251.id)).toBe('s2.5.01');
    expect(lessonForTopic('s2.5.01')?.id).toBe('2-5-1');
    const visuals = visualsFor(v251.id);
    const screens = lessonScreens(v251, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v251, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v251.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v251.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 draw their pictures on tinted rows and the recap's boy is half hidden, so they have no picture.
    const pages = visuals?.pages ?? {};
    expect(v251.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE007']);
  });

  it('fits lesson 2.5.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v252.id)).toBe('s2.5.02');
    expect(lessonForTopic('s2.5.02')?.id).toBe('2-5-2');
    const visuals = visualsFor(v252.id);
    const screens = lessonScreens(v252, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v252, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v252.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v252.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 3 and 5 and page 4's examples are pictured; page 6 pictures each comparison item.
    expect(pageBlockArt(v252.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(pageBlockArt(v252.pages[3], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v252.pages[4], visuals).BLOCK007?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v252.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007']);
  });

  it('fits lesson 2.5.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v253.id)).toBe('s2.5.03');
    expect(lessonForTopic('s2.5.03')?.id).toBe('2-5-3');
    const visuals = visualsFor(v253.id);
    const screens = lessonScreens(v253, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v253, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v253.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v253.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 3, 4 and 6 and page 5's examples are pictured; page 7 pictures each comparison item.
    expect(pageBlockArt(v253.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(pageBlockArt(v253.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(pageBlockArt(v253.pages[4], visuals).BLOCK006?.examples).toHaveLength(2);
    expect(pageBlockArt(v253.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v253.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v254.id)).toBe('s2.5.04');
    expect(lessonForTopic('s2.5.04')?.id).toBe('2-5-4');
    const visuals = visualsFor(v254.id);
    const screens = lessonScreens(v254, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v254, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v254.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v254.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3's example and the rules on pages 4, 5 and 6 are pictured; page 7 pictures each comparison item.
    expect(pageBlockArt(v254.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(pageBlockArt(v254.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(pageBlockArt(v254.pages[4], visuals).BLOCK007?.examples).toHaveLength(1);
    expect(pageBlockArt(v254.pages[5], visuals).BLOCK009?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v254.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v255.id)).toBe('s2.5.05');
    expect(lessonForTopic('s2.5.05')?.id).toBe('2-5-5');
    const visuals = visualsFor(v255.id);
    const screens = lessonScreens(v255, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v255, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v255.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v255.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 2, 3, 4 and 6 are pictured, page 3 once per example.
    expect(pageBlockArt(v255.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(pageBlockArt(v255.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v255.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(pageBlockArt(v255.pages[5], visuals).BLOCK007?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v255.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v256.id)).toBe('s2.5.06');
    expect(lessonForTopic('s2.5.06')?.id).toBe('2-5-6');
    const visuals = visualsFor(v256.id);
    const screens = lessonScreens(v256, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v256, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v256.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v256.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 3 to 7, so only page 1 has a picture.
    const pages = visuals?.pages ?? {};
    expect(v256.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(visuals?.exampleArt).toBeUndefined();
  });

  it('fits lesson 2.5.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v257.id)).toBe('s2.5.07');
    expect(lessonForTopic('s2.5.07')?.id).toBe('2-5-7');
    const visuals = visualsFor(v257.id);
    const screens = lessonScreens(v257, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v257, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v257.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v257.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture their example; page 1 has its own picture.
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v257.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v257.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v258.id)).toBe('s2.5.08');
    expect(lessonForTopic('s2.5.08')?.id).toBe('2-5-8');
    const visuals = visualsFor(v258.id);
    const screens = lessonScreens(v258, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v258, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v258.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v258.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 3 to 6, so only page 1's example is pictured; pages 3
    // and 5 show a boy stating the page's rule.
    const pages = visuals?.pages ?? {};
    expect(v258.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE003', 'PAGE005']);
    expect(visuals?.exampleArt).toBeUndefined();
  });

  it('fits lesson 2.5.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v259.id)).toBe('s2.5.09');
    expect(lessonForTopic('s2.5.09')?.id).toBe('2-5-9');
    const visuals = visualsFor(v259.id);
    const screens = lessonScreens(v259, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v259, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v259.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v259.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 3, 4 and 5 and page 6's example are pictured; page 1 has its own picture.
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v259.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v259.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2510.id)).toBe('s2.5.10');
    expect(lessonForTopic('s2.5.10')?.id).toBe('2-5-10');
    const visuals = visualsFor(v2510.id);
    const screens = lessonScreens(v2510, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2510, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2510.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2510.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 4 to 7 picture their example; page 1 has its own picture.
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK007'], [6, 'BLOCK008']] as const)
      expect(pageBlockArt(v2510.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2510.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2511.id)).toBe('s2.5.11');
    expect(lessonForTopic('s2.5.11')?.id).toBe('2-5-11');
    const visuals = visualsFor(v2511.id);
    const screens = lessonScreens(v2511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2511.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2's example is pictured; page 7 pictures each comparison item; the recap has no picture.
    expect(pageBlockArt(v2511.pages[1], visuals).BLOCK004?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2511.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE002', 'PAGE007', 'PAGE008']);
  });

  it('fits lesson 2.5.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2512.id)).toBe('s2.5.12');
    expect(lessonForTopic('s2.5.12')?.id).toBe('2-5-12');
    const visuals = visualsFor(v2512.id);
    const screens = lessonScreens(v2512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2512.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 7 picture their example; page 1 has its own picture.
    for (const [i, block] of [[1, 'BLOCK004'], [2, 'BLOCK006'], [3, 'BLOCK007'], [4, 'BLOCK008'], [5, 'BLOCK009'], [6, 'BLOCK011']] as const)
      expect(pageBlockArt(v2512.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2512.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 2.5.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v2513.id)).toBe('s2.5.13');
    expect(lessonForTopic('s2.5.13')?.id).toBe('2-5-13');
    const visuals = visualsFor(v2513.id);
    const screens = lessonScreens(v2513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2513.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3's example is pictured; the warning pages show their character as the page's picture; the recap has none.
    expect(pageBlockArt(v2513.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v2513.pages.filter((p) => !pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003', 'PAGE008']);
  });

  it('fits lesson 2.5.14 on screens, with a check after each dimension and a longer final check', () => {
    // The last lesson of Chapter 2.5.
    expect(curriculumTopicId(v2514.id)).toBe('s2.5.14');
    expect(lessonForTopic('s2.5.14')?.id).toBe('2-5-14');
    const visuals = visualsFor(v2514.id);
    const screens = lessonScreens(v2514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v2514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v2514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v2514.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Every page but 3 and the recap pictures its example (page 5 once per example); page 3 has one page picture.
    for (const [i, block, n] of [[0, 'BLOCK002', 1], [1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 1], [6, 'BLOCK008', 1]] as const)
      expect(pageBlockArt(v2514.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v2514.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE003']);
  });

  it('fits lesson 3.1.1 on screens, with a check after each dimension and a longer final check', () => {
    // The first lesson of Stage 3.
    expect(curriculumTopicId(v311.id)).toBe('s3.1.01');
    expect(lessonForTopic('s3.1.01')?.id).toBe('3-1-1');
    const visuals = visualsFor(v311.id);
    const screens = lessonScreens(v311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v311.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1's mockup bubble is misspelt, so only page 2's example and pages 6 and 7 are pictured.
    expect(pageBlockArt(v311.pages[1], visuals).BLOCK004?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v311.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE006', 'PAGE007']);
  });

  it('fits lesson 3.1.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v312.id)).toBe('s3.1.02');
    expect(lessonForTopic('s3.1.02')?.id).toBe('3-1-2');
    const visuals = visualsFor(v312.id);
    const screens = lessonScreens(v312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v312.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture each example; page 1 has its own picture.
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v312.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v312.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v313.id)).toBe('s3.1.03');
    expect(lessonForTopic('s3.1.03')?.id).toBe('3-1-3');
    const visuals = visualsFor(v313.id);
    const screens = lessonScreens(v313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 3 to 6, so only pages 1 and 2 are pictured.
    expect(pageBlockArt(v313.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v313.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
  });

  it('fits lesson 3.1.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v314.id)).toBe('s3.1.04');
    expect(lessonForTopic('s3.1.04')?.id).toBe('3-1-4');
    const visuals = visualsFor(v314.id);
    const screens = lessonScreens(v314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 2 to 5 picture each example; page 6 pictures each comparison item.
    for (const [i, block, n] of [[1, 'BLOCK003', 2], [2, 'BLOCK004', 1], [3, 'BLOCK006', 1], [4, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v314.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v314.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v315.id)).toBe('s3.1.05');
    expect(lessonForTopic('s3.1.05')?.id).toBe('3-1-5');
    const visuals = visualsFor(v315.id);
    const screens = lessonScreens(v315, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v315, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v315.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v315.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 4 and 6 picture each example; page 5 pictures each comparison item.
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK006', 2], [5, 'BLOCK008', 1]] as const)
      expect(pageBlockArt(v315.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v315.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v316.id)).toBe('s3.1.06');
    expect(lessonForTopic('s3.1.06')?.id).toBe('3-1-6');
    const visuals = visualsFor(v316.id);
    const screens = lessonScreens(v316, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v316, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v316.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v316.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3 and 5 picture each example; pages 1 and 4 have their own picture. Page 6's mockup bubble is garbled.
    for (const [i, block, n] of [[1, 'BLOCK003', 2], [2, 'BLOCK004', 1], [4, 'BLOCK006', 1]] as const)
      expect(pageBlockArt(v316.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v316.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE004']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 3.1.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v317.id)).toBe('s3.1.07');
    expect(lessonForTopic('s3.1.07')?.id).toBe('3-1-7');
    const visuals = visualsFor(v317.id);
    const screens = lessonScreens(v317, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v317, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v317.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v317.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The rules on pages 2, 3, 4 and 6 are pictured; page 5 pictures each comparison item.
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v317.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v317.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v318.id)).toBe('s3.1.08');
    expect(lessonForTopic('s3.1.08')?.id).toBe('3-1-8');
    const visuals = visualsFor(v318.id);
    const screens = lessonScreens(v318, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v318, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v318.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v318.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture each example; page 6 pictures each comparison item.
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v318.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v318.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v319.id)).toBe('s3.1.09');
    expect(lessonForTopic('s3.1.09')?.id).toBe('3-1-9');
    const visuals = visualsFor(v319.id);
    const screens = lessonScreens(v319, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v319, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v319.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v319.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their example; page 6 pictures each comparison item.
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v319.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v319.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3110.id)).toBe('s3.1.10');
    expect(lessonForTopic('s3.1.10')?.id).toBe('3-1-10');
    const visuals = visualsFor(v3110.id);
    const screens = lessonScreens(v3110, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3110, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3110.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3110.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 4 to 6, so only pages 1 to 3 are pictured.
    expect(pageBlockArt(v3110.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(pageBlockArt(v3110.pages[2], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005']);
    const pages = visuals?.pages ?? {};
    expect(v3110.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3111.id)).toBe('s3.1.11');
    expect(lessonForTopic('s3.1.11')?.id).toBe('3-1-11');
    const visuals = visualsFor(v3111.id);
    const screens = lessonScreens(v3111, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3111, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3111.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3111.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 4 picture their example; pages 5 and 6 picture each comparison item.
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK006']] as const)
      expect(pageBlockArt(v3111.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007', 'BLOCK008']);
    const pages = visuals?.pages ?? {};
    expect(v3111.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3112.id)).toBe('s3.1.12');
    expect(lessonForTopic('s3.1.12')?.id).toBe('3-1-12');
    const visuals = visualsFor(v3112.id);
    const screens = lessonScreens(v3112, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3112, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3112.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3112.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 4 to 6, so only pages 1 to 3 are pictured.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v3112.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3112.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3113.id)).toBe('s3.1.13');
    expect(lessonForTopic('s3.1.13')?.id).toBe('3-1-13');
    const visuals = visualsFor(v3113.id);
    const screens = lessonScreens(v3113, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3113, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3113.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3113.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3 and 6 picture their example; page 5 pictures each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3113.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK006']);
    const pages = visuals?.pages ?? {};
    expect(v3113.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3114.id)).toBe('s3.1.14');
    expect(lessonForTopic('s3.1.14')?.id).toBe('3-1-14');
    const visuals = visualsFor(v3114.id);
    const screens = lessonScreens(v3114, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3114, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3114.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3114.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 5 picture their example; the tables on pages 2, 4 and 6 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    for (const [i, block] of [[2, 'BLOCK004'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v3114.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3114.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3115.id)).toBe('s3.1.15');
    expect(lessonForTopic('s3.1.15')?.id).toBe('3-1-15');
    const visuals = visualsFor(v3115.id);
    const screens = lessonScreens(v3115, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3115, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3115.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3115.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3 and 6 picture their rule's example; the common-mistake pages stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3115.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3115.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3116.id)).toBe('s3.1.16');
    expect(lessonForTopic('s3.1.16')?.id).toBe('3-1-16');
    const visuals = visualsFor(v3116.id);
    const screens = lessonScreens(v3116, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3116, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3116.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3116.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 5 picture their rule's example; page 3 (two examples) and page 4 (misspelt sign) stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK006']);
    for (const [i, block] of [[1, 'BLOCK003'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v3116.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3116.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3117.id)).toBe('s3.1.17');
    expect(lessonForTopic('s3.1.17')?.id).toBe('3-1-17');
    const visuals = visualsFor(v3117.id);
    const screens = lessonScreens(v3117, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3117, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3117.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3117.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 4 picture their rule's example; the two-example rules on pages 5 and 6 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005']);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v3117.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3117.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3118.id)).toBe('s3.1.18');
    expect(lessonForTopic('s3.1.18')?.id).toBe('3-1-18');
    const visuals = visualsFor(v3118.id);
    const screens = lessonScreens(v3118, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3118, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3118.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3118.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 4 picture their rule's example, page 5 each of its two examples, page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v3118.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    const pages = visuals?.pages ?? {};
    expect(v3118.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3119.id)).toBe('s3.1.19');
    expect(lessonForTopic('s3.1.19')?.id).toBe('3-1-19');
    const visuals = visualsFor(v3119.id);
    const screens = lessonScreens(v3119, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3119, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3119.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3119.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's examples differ from the lesson's on pages 3 to 5, so only pages 1 and 2 are pictured.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
    expect(pageBlockArt(v3119.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3119.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.1.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3120.id)).toBe('s3.1.20');
    expect(lessonForTopic('s3.1.20')?.id).toBe('3-1-20');
    const visuals = visualsFor(v3120.id);
    const screens = lessonScreens(v3120, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3120, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3120.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3120.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 5 picture their rule's example; page 6 pictures each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK006', 'BLOCK008']);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK006'], [4, 'BLOCK008']] as const)
      expect(pageBlockArt(v3120.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK010']);
    const pages = visuals?.pages ?? {};
    expect(v3120.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v321.id)).toBe('s3.2.01');
    expect(lessonForTopic('s3.2.01')?.id).toBe('3-2-1');
    const visuals = visualsFor(v321.id);
    const screens = lessonScreens(v321, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v321, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v321.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v321.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Only page 1 matches its mockup, so it is the only page pictured.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v321.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v322.id)).toBe('s3.2.02');
    expect(lessonForTopic('s3.2.02')?.id).toBe('3-2-2');
    const visuals = visualsFor(v322.id);
    const screens = lessonScreens(v322, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v322, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v322.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v322.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 4 pictures its rule's example (pictures on pages 3 and 5 would overflow); page 7 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005']);
    expect(pageBlockArt(v322.pages[3], visuals).BLOCK005?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK009']);
    const pages = visuals?.pages ?? {};
    expect(v322.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v323.id)).toBe('s3.2.03');
    expect(lessonForTopic('s3.2.03')?.id).toBe('3-2-3');
    const visuals = visualsFor(v323.id);
    const screens = lessonScreens(v323, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v323, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v323.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE005', 'PAGE007']);
    expect(v323.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 4 picture their rule's example; page 3's two wide strips stay out.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005']);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v323.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v323.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v324.id)).toBe('s3.2.04');
    expect(lessonForTopic('s3.2.04')?.id).toBe('3-2-4');
    const visuals = visualsFor(v324.id);
    const screens = lessonScreens(v324, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v324, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v324.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v324.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Only page 1 has a scene that reads at picture size.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v324.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v325.id)).toBe('s3.2.05');
    expect(lessonForTopic('s3.2.05')?.id).toBe('3-2-5');
    const visuals = visualsFor(v325.id);
    const screens = lessonScreens(v325, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v325, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v325.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v325.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 4 and 5 picture their example; the two-example pages 3 and 6 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005', 'BLOCK006']);
    for (const [i, block] of [[3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v325.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v325.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v326.id)).toBe('s3.2.06');
    expect(lessonForTopic('s3.2.06')?.id).toBe('3-2-6');
    const visuals = visualsFor(v326.id);
    const screens = lessonScreens(v326, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v326, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v326.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v326.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 4 to 6 picture their rule's example; pages 2 and 7 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005', 'BLOCK006', 'BLOCK008']);
    for (const [i, block] of [[3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v326.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v326.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v327.id)).toBe('s3.2.07');
    expect(lessonForTopic('s3.2.07')?.id).toBe('3-2-7');
    const visuals = visualsFor(v327.id);
    const screens = lessonScreens(v327, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v327, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v327.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v327.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 5 and 6 picture their one exchange; the two-exchange pages 4 and 7 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK007', 'BLOCK009']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK005'], [4, 'BLOCK007'], [5, 'BLOCK009']] as const)
      expect(pageBlockArt(v327.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v327.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v328.id)).toBe('s3.2.08');
    expect(lessonForTopic('s3.2.08')?.id).toBe('3-2-8');
    const visuals = visualsFor(v328.id);
    const screens = lessonScreens(v328, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v328, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v328.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v328.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 5 picture their one example; the two-example pages 2, 4 and 6 stay text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    for (const [i, block] of [[2, 'BLOCK004'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v328.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v328.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v329.id)).toBe('s3.2.09');
    expect(lessonForTopic('s3.2.09')?.id).toBe('3-2-9');
    const visuals = visualsFor(v329.id);
    const screens = lessonScreens(v329, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v329, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v329.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v329.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their rule's example; page 4's two strips and page 6's rows stay out.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v329.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v329.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3210.id)).toBe('s3.2.10');
    expect(lessonForTopic('s3.2.10')?.id).toBe('3-2-10');
    const visuals = visualsFor(v3210.id);
    const screens = lessonScreens(v3210, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3210, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3210.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3210.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's pages 5 and 6 use other sentences, so only page 1 is pictured.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3210.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3211.id)).toBe('s3.2.11');
    expect(lessonForTopic('s3.2.11')?.id).toBe('3-2-11');
    const visuals = visualsFor(v3211.id);
    const screens = lessonScreens(v3211, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3211, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3211.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v3211.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture their one example; page 7's two strips stay out.
    const blocks = ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007'] as const;
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual([...blocks]);
    blocks.forEach((block, i) => expect(pageBlockArt(v3211.pages[i + 1], visuals)[block]?.examples).toHaveLength(1));
    const pages = visuals?.pages ?? {};
    expect(v3211.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3212.id)).toBe('s3.2.12');
    expect(lessonForTopic('s3.2.12')?.id).toBe('3-2-12');
    const visuals = visualsFor(v3212.id);
    const screens = lessonScreens(v3212, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3212, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3212.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3212.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Only page 1 is pictured: page 3's strips are too small and pages 4 to 6 are common-mistake cards.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3212.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.2.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3213.id)).toBe('s3.2.13');
    expect(lessonForTopic('s3.2.13')?.id).toBe('3-2-13');
    const visuals = visualsFor(v3213.id);
    const screens = lessonScreens(v3213, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3213, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3213.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3213.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 5 picture their rule's example; page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK006']);
    for (const [i, block] of [[1, 'BLOCK003'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v3213.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    const pages = visuals?.pages ?? {};
    expect(v3213.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v331.id)).toBe('s3.3.01');
    expect(lessonForTopic('s3.3.01')?.id).toBe('3-3-1');
    const visuals = visualsFor(v331.id);
    const screens = lessonScreens(v331, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v331, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v331.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v331.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 4 pictures each of its two examples.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005']);
    expect(pageBlockArt(v331.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v331.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v332.id)).toBe('s3.3.02');
    expect(lessonForTopic('s3.3.02')?.id).toBe('3-3-2');
    const visuals = visualsFor(v332.id);
    const screens = lessonScreens(v332, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v332, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v332.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v332.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their example; page 6's two sentences are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK006'], [4, 'BLOCK007']] as const)
      expect(pageBlockArt(v332.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v332.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v333.id)).toBe('s3.3.03');
    expect(lessonForTopic('s3.3.03')?.id).toBe('3-3-3');
    const visuals = visualsFor(v333.id);
    const screens = lessonScreens(v333, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v333, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v333.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v333.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2 pictures both its examples, pages 3 to 5 their one example, page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    expect(pageBlockArt(v333.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v333.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    const pages = visuals?.pages ?? {};
    expect(v333.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v334.id)).toBe('s3.3.04');
    expect(lessonForTopic('s3.3.04')?.id).toBe('3-3-4');
    const visuals = visualsFor(v334.id);
    const screens = lessonScreens(v334, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v334, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v334.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v334.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 4 and 6 picture their rule's example; page 5 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v334.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK006']);
    const pages = visuals?.pages ?? {};
    expect(v334.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v335.id)).toBe('s3.3.05');
    expect(lessonForTopic('s3.3.05')?.id).toBe('3-3-5');
    const visuals = visualsFor(v335.id);
    const screens = lessonScreens(v335, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v335, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v335.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v335.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup's sentences differ from the lesson's on pages 4 and 5, so only pages 2 and 6 picture their example.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v335.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v335.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v336.id)).toBe('s3.3.06');
    expect(lessonForTopic('s3.3.06')?.id).toBe('3-3-6');
    const visuals = visualsFor(v336.id);
    const screens = lessonScreens(v336, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v336, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v336.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v336.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their rule's example; page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v336.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    const pages = visuals?.pages ?? {};
    expect(v336.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v337.id)).toBe('s3.3.07');
    expect(lessonForTopic('s3.3.07')?.id).toBe('3-3-7');
    const visuals = visualsFor(v337.id);
    const screens = lessonScreens(v337, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v337, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v337.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v337.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 5 picture their example, page 3 both its examples, page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    expect(pageBlockArt(v337.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v337.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK008']);
    const pages = visuals?.pages ?? {};
    expect(v337.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v338.id)).toBe('s3.3.08');
    expect(lessonForTopic('s3.3.08')?.id).toBe('3-3-8');
    const visuals = visualsFor(v338.id);
    const screens = lessonScreens(v338, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v338, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v338.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v338.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 5 picture their rule's example, page 3 both its examples, page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    expect(pageBlockArt(v338.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v338.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    const pages = visuals?.pages ?? {};
    expect(v338.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v339.id)).toBe('s3.3.09');
    expect(lessonForTopic('s3.3.09')?.id).toBe('3-3-9');
    const visuals = visualsFor(v339.id);
    const screens = lessonScreens(v339, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v339, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v339.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v339.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2 pictures both its rule's examples, pages 3 to 5 their one example; page 6 is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    expect(pageBlockArt(v339.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v339.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v339.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3310.id)).toBe('s3.3.10');
    expect(lessonForTopic('s3.3.10')?.id).toBe('3-3-10');
    const visuals = visualsFor(v3310.id);
    const screens = lessonScreens(v3310, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3310, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3310.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v3310.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 7 each picture their one example.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK008', 'BLOCK009']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006'], [5, 'BLOCK008'], [6, 'BLOCK009']] as const)
      expect(pageBlockArt(v3310.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3310.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3311.id)).toBe('s3.3.11');
    expect(lessonForTopic('s3.3.11')?.id).toBe('3-3-11');
    const visuals = visualsFor(v3311.id);
    const screens = lessonScreens(v3311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3311.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their rule's example; page 6 each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK007']] as const)
      expect(pageBlockArt(v3311.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK008']);
    const pages = visuals?.pages ?? {};
    expect(v3311.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3312.id)).toBe('s3.3.12');
    expect(lessonForTopic('s3.3.12')?.id).toBe('3-3-12');
    const visuals = visualsFor(v3312.id);
    const screens = lessonScreens(v3312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3312.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 5 and 6 picture their one example; page 4 both its rule's examples.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    expect(pageBlockArt(v3312.pages[3], visuals).BLOCK005?.examples).toHaveLength(2);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [4, 'BLOCK006'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3312.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3312.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3313.id)).toBe('s3.3.13');
    expect(lessonForTopic('s3.3.13')?.id).toBe('3-3-13');
    const visuals = visualsFor(v3313.id);
    const screens = lessonScreens(v3313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup matches the lesson's sentences only on pages 2 and 3, so only their rules are pictured.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v3313.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3313.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual([]);
  });

  it('fits lesson 3.3.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3314.id)).toBe('s3.3.14');
    expect(lessonForTopic('s3.3.14')?.id).toBe('3-3-14');
    const visuals = visualsFor(v3314.id);
    const screens = lessonScreens(v3314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3, 5 and 6 are each one picture of both strips, since their bubbles cross the gap between the strips.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [4, 'BLOCK006'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3314.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3314.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3315.id)).toBe('s3.3.15');
    expect(lessonForTopic('s3.3.15')?.id).toBe('3-3-15');
    const visuals = visualsFor(v3315.id);
    const screens = lessonScreens(v3315, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3315, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3315.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3315.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006', 'BLOCK008']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK006'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v3315.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v3315.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3316.id)).toBe('s3.3.16');
    expect(lessonForTopic('s3.3.16')?.id).toBe('3-3-16');
    const visuals = visualsFor(v3316.id);
    const screens = lessonScreens(v3316, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3316, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3316.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3316.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 5 are each one picture of both examples.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v3316.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3316.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3317.id)).toBe('s3.3.17');
    expect(lessonForTopic('s3.3.17')?.id).toBe('3-3-17');
    const visuals = visualsFor(v3317.id);
    const screens = lessonScreens(v3317, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3317, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3317.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3317.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3317.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3317.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3318.id)).toBe('s3.3.18');
    expect(lessonForTopic('s3.3.18')?.id).toBe('3-3-18');
    const visuals = visualsFor(v3318.id);
    const screens = lessonScreens(v3318, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3318, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3318.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3318.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3 is one picture of both examples.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block] of [[2, 'BLOCK004'], [4, 'BLOCK006'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3318.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK005).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v3318.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3319.id)).toBe('s3.3.19');
    expect(lessonForTopic('s3.3.19')?.id).toBe('3-3-19');
    const visuals = visualsFor(v3319.id);
    const screens = lessonScreens(v3319, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3319, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3319.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3319.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK008']);
    expect(pageBlockArt(v3319.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(pageBlockArt(v3319.pages[5], visuals).BLOCK008?.examples).toHaveLength(1);
    const pages = visuals?.pages ?? {};
    expect(v3319.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3320.id)).toBe('s3.3.20');
    expect(lessonForTopic('s3.3.20')?.id).toBe('3-3-20');
    const visuals = visualsFor(v3320.id);
    const screens = lessonScreens(v3320, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3320, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3320.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3320.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3 is one picture of both examples.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v3320.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v3320.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3321.id)).toBe('s3.3.21');
    expect(lessonForTopic('s3.3.21')?.id).toBe('3-3-21');
    const visuals = visualsFor(v3321.id);
    const screens = lessonScreens(v3321, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3321, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3321.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3321.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // The mockup matches the lesson only on pages 1 and 2.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v3321.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3322.id)).toBe('s3.3.22');
    expect(lessonForTopic('s3.3.22')?.id).toBe('3-3-22');
    const visuals = visualsFor(v3322.id);
    const screens = lessonScreens(v3322, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3322, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3322.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3322.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[2, 'BLOCK004', 3], [4, 'BLOCK006', 2], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v3322.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v3322.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3323.id)).toBe('s3.3.23');
    expect(lessonForTopic('s3.3.23')?.id).toBe('3-3-23');
    const visuals = visualsFor(v3323.id);
    const screens = lessonScreens(v3323, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3323, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3323.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3323.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK007']);
    for (const [i, block, n] of [[2, 'BLOCK004', 1], [4, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v3323.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v3323.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3324.id)).toBe('s3.3.24');
    expect(lessonForTopic('s3.3.24')?.id).toBe('3-3-24');
    const visuals = visualsFor(v3324.id);
    const screens = lessonScreens(v3324, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3324, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3324.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE007']);
    expect(v3324.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 4 and 5 are each one picture of both examples.
    const blocks = ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007', 'BLOCK008'];
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(blocks);
    blocks.forEach((block, i) => expect(pageBlockArt(v3324.pages[i + 1], visuals)[block]?.examples).toHaveLength(1));
    const pages = visuals?.pages ?? {};
    expect(v3324.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.3.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3325.id)).toBe('s3.3.25');
    expect(lessonForTopic('s3.3.25')?.id).toBe('3-3-25');
    const visuals = visualsFor(v3325.id);
    const screens = lessonScreens(v3325, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3325, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3325.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v3325.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Every page but the checklist recap shows its mockup scene as the page's picture.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3325.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(
      ['PAGE001', 'PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007'],
    );
  });

  it('fits lesson 3.4.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v341.id)).toBe('s3.4.01');
    expect(lessonForTopic('s3.4.01')?.id).toBe('3-4-1');
    const visuals = visualsFor(v341.id);
    const screens = lessonScreens(v341, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v341, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v341.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v341.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 5 picture their example; page 2 pictures each comparison item.
    for (const [i, block] of [[2, 'BLOCK004'], [4, 'BLOCK006']] as const)
      expect(pageBlockArt(v341.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v341.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v342.id)).toBe('s3.4.02');
    expect(lessonForTopic('s3.4.02')?.id).toBe('3-4-2');
    const visuals = visualsFor(v342.id);
    const screens = lessonScreens(v342, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v342, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v342.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v342.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 4 picture their example (page 5's mockup bubble is misspelt, so it is text-only).
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v342.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v342.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v343.id)).toBe('s3.4.03');
    expect(lessonForTopic('s3.4.03')?.id).toBe('3-4-3');
    const visuals = visualsFor(v343.id);
    const screens = lessonScreens(v343, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v343, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v343.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v343.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4, 5 and 6 picture their examples (page 5 one each); page 3's comparison is text-only.
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v343.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v343.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v344.id)).toBe('s3.4.04');
    expect(lessonForTopic('s3.4.04')?.id).toBe('3-4-4');
    const visuals = visualsFor(v344.id);
    const screens = lessonScreens(v344, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v344, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v344.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v344.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their examples; the mockup's pages 4 to 6 don't match the lesson, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2]] as const)
      expect(pageBlockArt(v344.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v344.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v345.id)).toBe('s3.4.05');
    expect(lessonForTopic('s3.4.05')?.id).toBe('3-4-5');
    const visuals = visualsFor(v345.id);
    const screens = lessonScreens(v345, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v345, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v345.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v345.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their examples (page 3 one each); page 6 pictures each comparison item.
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 1]] as const)
      expect(pageBlockArt(v345.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v345.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v346.id)).toBe('s3.4.06');
    expect(lessonForTopic('s3.4.06')?.id).toBe('3-4-6');
    const visuals = visualsFor(v346.id);
    const screens = lessonScreens(v346, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v346, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v346.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v346.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their examples; the mockup's pages 4 to 6 don't match the lesson, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2]] as const)
      expect(pageBlockArt(v346.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v346.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v347.id)).toBe('s3.4.07');
    expect(lessonForTopic('s3.4.07')?.id).toBe('3-4-7');
    const visuals = visualsFor(v347.id);
    const screens = lessonScreens(v347, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v347, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v347.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v347.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 picture their example; page 6 pictures each comparison item.
    const blocks = ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006'];
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(blocks);
    blocks.forEach((block, i) => expect(pageBlockArt(v347.pages[i + 1], visuals)[block]?.examples).toHaveLength(1));
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v347.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v348.id)).toBe('s3.4.08');
    expect(lessonForTopic('s3.4.08')?.id).toBe('3-4-8');
    const visuals = visualsFor(v348.id);
    const screens = lessonScreens(v348, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v348, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v348.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v348.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture their examples (page 3 one each).
    const blocks = ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007'];
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(blocks);
    blocks.forEach((block, i) => expect(pageBlockArt(v348.pages[i + 1], visuals)[block]?.examples).toHaveLength(i === 1 ? 2 : 1));
    const pages = visuals?.pages ?? {};
    expect(v348.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v349.id)).toBe('s3.4.09');
    expect(lessonForTopic('s3.4.09')?.id).toBe('3-4-9');
    const visuals = visualsFor(v349.id);
    const screens = lessonScreens(v349, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v349, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v349.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v349.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture their examples (pages 3 and 5 one each).
    const blocks = ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007'];
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(blocks);
    blocks.forEach((block, i) => expect(pageBlockArt(v349.pages[i + 1], visuals)[block]?.examples).toHaveLength(i % 2 ? 2 : 1));
    const pages = visuals?.pages ?? {};
    expect(v349.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3410.id)).toBe('s3.4.10');
    expect(lessonForTopic('s3.4.10')?.id).toBe('3-4-10');
    const visuals = visualsFor(v3410.id);
    const screens = lessonScreens(v3410, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3410, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3410.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3410.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 5 and 6 picture their examples (pages 3 and 6 one each); page 4's list is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v3410.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v3410.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3411.id)).toBe('s3.4.11');
    expect(lessonForTopic('s3.4.11')?.id).toBe('3-4-11');
    const visuals = visualsFor(v3411.id);
    const screens = lessonScreens(v3411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3, 4 and 6 picture their examples (page 6 one each); page 2 pictures each comparison item.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[2, 'BLOCK004', 1], [3, 'BLOCK005', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v3411.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    const pages = visuals?.pages ?? {};
    expect(v3411.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3412.id)).toBe('s3.4.12');
    expect(lessonForTopic('s3.4.12')?.id).toBe('3-4-12');
    const visuals = visualsFor(v3412.id);
    const screens = lessonScreens(v3412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3 and 4 picture their example; page 6's mistake card has the backpack as its picture.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005']);
    for (const [i, block] of [[2, 'BLOCK004'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v3412.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3412.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE006']);
  });

  it('fits lesson 3.4.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3413.id)).toBe('s3.4.13');
    expect(lessonForTopic('s3.4.13')?.id).toBe('3-4-13');
    const visuals = visualsFor(v3413.id);
    const screens = lessonScreens(v3413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3413.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3 and 5 picture their examples (pages 3 and 5 one each); page 4's list and page 6 are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v3413.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3413.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3414.id)).toBe('s3.4.14');
    expect(lessonForTopic('s3.4.14')?.id).toBe('3-4-14');
    const visuals = visualsFor(v3414.id);
    const screens = lessonScreens(v3414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3414.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 4 and 6 picture their examples (page 3 one each); page 5's corner shop is the page's picture.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v3414.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v3414.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE005']);
  });

  it('fits lesson 3.4.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3415.id)).toBe('s3.4.15');
    expect(lessonForTopic('s3.4.15')?.id).toBe('3-4-15');
    const visuals = visualsFor(v3415.id);
    const screens = lessonScreens(v3415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE002', 'PAGE004', 'PAGE006']);
    expect(v3415.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their example; the mockup's pages 4 and 6 don't match the lesson, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v3415.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3415.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3416.id)).toBe('s3.4.16');
    expect(lessonForTopic('s3.4.16')?.id).toBe('3-4-16');
    const visuals = visualsFor(v3416.id);
    const screens = lessonScreens(v3416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3416.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 5 picture their examples (page 5 one each); page 6's mistake card has the car as its picture.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v3416.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v3416.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE006']);
  });

  it('fits lesson 3.4.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3417.id)).toBe('s3.4.17');
    expect(lessonForTopic('s3.4.17')?.id).toBe('3-4-17');
    const visuals = visualsFor(v3417.id);
    const screens = lessonScreens(v3417, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3417, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3417.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3417.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3, 5 and 6 picture their example; the list pages (2 and 4) and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block] of [[2, 'BLOCK004'], [4, 'BLOCK006'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3417.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3417.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.4.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3418.id)).toBe('s3.4.18');
    expect(lessonForTopic('s3.4.18')?.id).toBe('3-4-18');
    const visuals = visualsFor(v3418.id);
    const screens = lessonScreens(v3418, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3418, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3418.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE004', 'PAGE006', 'PAGE007']);
    expect(v3418.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Each mistake page (2 to 7) has its sentence's picture beside the card; the intro and the checklist are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3418.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual([
      'PAGE002', 'PAGE003', 'PAGE004', 'PAGE005', 'PAGE006', 'PAGE007',
    ]);
  });

  it('fits lesson 3.5.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v351.id)).toBe('s3.5.01');
    expect(lessonForTopic('s3.5.01')?.id).toBe('3-5-1');
    const visuals = visualsFor(v351.id);
    const screens = lessonScreens(v351, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v351, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v351.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v351.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their example; page 5's Arjun is the comparison page's picture.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v351.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v351.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE005']);
  });

  it('fits lesson 3.5.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v352.id)).toBe('s3.5.02');
    expect(lessonForTopic('s3.5.02')?.id).toBe('3-5-2');
    const visuals = visualsFor(v352.id);
    const screens = lessonScreens(v352, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v352, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v352.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v352.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 5 and 6 picture their example; page 4 (said to) and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK007', 'BLOCK008']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [4, 'BLOCK007'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v352.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v352.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v353.id)).toBe('s3.5.03');
    expect(lessonForTopic('s3.5.03')?.id).toBe('3-5-3');
    const visuals = visualsFor(v353.id);
    const screens = lessonScreens(v353, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v353, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v353.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v353.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2 pictures each column; pages 3, 5 and 6 picture their examples (pages 5 and 6 one each).
    expect(visuals?.comparisonArt?.BLOCK003).toHaveLength(2);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[2, 'BLOCK004', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v353.pages[i], visuals)[block]?.examples).toHaveLength(n);
    const pages = visuals?.pages ?? {};
    expect(v353.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v354.id)).toBe('s3.5.04');
    expect(lessonForTopic('s3.5.04')?.id).toBe('3-5-4');
    const visuals = visualsFor(v354.id);
    const screens = lessonScreens(v354, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v354, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v354.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v354.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Each rule page (2 to 6) pictures its example; the backshift table and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const i of [1, 2, 3, 4, 5])
      expect(pageBlockArt(v354.pages[i], visuals)[`BLOCK00${i + 2}`]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v354.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v355.id)).toBe('s3.5.05');
    expect(lessonForTopic('s3.5.05')?.id).toBe('3-5-5');
    const visuals = visualsFor(v355.id);
    const screens = lessonScreens(v355, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v355, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v355.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v355.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 and 3 picture their example; the mockup's pages 4 to 6 use other sentences, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004']] as const)
      expect(pageBlockArt(v355.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v355.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v356.id)).toBe('s3.5.06');
    expect(lessonForTopic('s3.5.06')?.id).toBe('3-5-6');
    const visuals = visualsFor(v356.id);
    const screens = lessonScreens(v356, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v356, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v356.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v356.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 3, 4 and 6 picture their examples (page 3 one each); page 5's coach and Grandpa overlap, so it is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v356.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v356.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v357.id)).toBe('s3.5.07');
    expect(lessonForTopic('s3.5.07')?.id).toBe('3-5-7');
    const visuals = visualsFor(v357.id);
    const screens = lessonScreens(v357, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v357, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v357.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v357.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Each rule page (2 to 5) pictures its example; the mockup's page 6 panels use other sentences, so it is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const i of [1, 2, 3, 4])
      expect(pageBlockArt(v357.pages[i], visuals)[`BLOCK00${i + 2}`]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v357.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v358.id)).toBe('s3.5.08');
    expect(lessonForTopic('s3.5.08')?.id).toBe('3-5-8');
    const visuals = visualsFor(v358.id);
    const screens = lessonScreens(v358, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v358, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v358.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v358.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 2 pictures its example; the mockup's pages 3 to 6 don't match the lesson's sentences, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
    expect(pageBlockArt(v358.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v358.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v359.id)).toBe('s3.5.09');
    expect(lessonForTopic('s3.5.09')?.id).toBe('3-5-9');
    const visuals = visualsFor(v359.id);
    const screens = lessonScreens(v359, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v359, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v359.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v359.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 4 picture their example; page 6's two near-square speakers wouldn't fit, so it is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v359.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v359.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3510.id)).toBe('s3.5.10');
    expect(lessonForTopic('s3.5.10')?.id).toBe('3-5-10');
    const visuals = visualsFor(v3510.id);
    const screens = lessonScreens(v3510, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3510, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3510.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3510.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 5 pictures its example; the mockup gives pages 2 to 4 the wrong speakers, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006']);
    expect(pageBlockArt(v3510.pages[4], visuals).BLOCK006?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3510.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3511.id)).toBe('s3.5.11');
    expect(lessonForTopic('s3.5.11')?.id).toBe('3-5-11');
    const visuals = visualsFor(v3511.id);
    const screens = lessonScreens(v3511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3511.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 4 and 6 picture their example; page 5's Don't shout scene is the mistake page's picture.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3511.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3511.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE005']);
  });

  it('fits lesson 3.5.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3512.id)).toBe('s3.5.12');
    expect(lessonForTopic('s3.5.12')?.id).toBe('3-5-12');
    const visuals = visualsFor(v3512.id);
    const screens = lessonScreens(v3512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3512.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Each rule page (2, 3, 4 and 6) pictures its example; the comparison and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3512.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3512.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3513.id)).toBe('s3.5.13');
    expect(lessonForTopic('s3.5.13')?.id).toBe('3-5-13');
    const visuals = visualsFor(v3513.id);
    const screens = lessonScreens(v3513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3513.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Rule pages 2 to 5 picture their example; page 6's panels carry their own sentences, so it is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const i of [1, 2, 3, 4])
      expect(pageBlockArt(v3513.pages[i], visuals)[`BLOCK00${i + 2}`]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3513.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3514.id)).toBe('s3.5.14');
    expect(lessonForTopic('s3.5.14')?.id).toBe('3-5-14');
    const visuals = visualsFor(v3514.id);
    const screens = lessonScreens(v3514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v3514.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3 pictures both its examples; the mockup's pages 4 to 6 use other sentences, so they are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(pageBlockArt(v3514.pages[2], visuals).BLOCK004?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3514.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3515.id)).toBe('s3.5.15');
    expect(lessonForTopic('s3.5.15')?.id).toBe('3-5-15');
    const visuals = visualsFor(v3515.id);
    const screens = lessonScreens(v3515, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3515, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3515.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3515.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Each rule page (2 to 6) pictures its example; the recap is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const i of [1, 2, 3, 4, 5])
      expect(pageBlockArt(v3515.pages[i], visuals)[`BLOCK00${i + 2}`]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3515.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3516.id)).toBe('s3.5.16');
    expect(lessonForTopic('s3.5.16')?.id).toBe('3-5-16');
    const visuals = visualsFor(v3516.id);
    const screens = lessonScreens(v3516, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3516, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3516.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3516.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 6 picture their examples (page 6 both of them); the recap is text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, n] of [[1, 1], [2, 1], [3, 1], [4, 1], [5, 2]] as const)
      expect(pageBlockArt(v3516.pages[i], visuals)[`BLOCK00${i + 2}`]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3516.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3517.id)).toBe('s3.5.17');
    expect(lessonForTopic('s3.5.17')?.id).toBe('3-5-17');
    const visuals = visualsFor(v3517.id);
    const screens = lessonScreens(v3517, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3517, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3517.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3517.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3517.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3518.id)).toBe('s3.5.18');
    expect(lessonForTopic('s3.5.18')?.id).toBe('3-5-18');
    const visuals = visualsFor(v3518.id);
    const screens = lessonScreens(v3518, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3518, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3518.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3518.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 6 picture their example; page 3 (two examples), page 5's comparison and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3518.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3518.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
  });

  it('fits lesson 3.5.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3519.id)).toBe('s3.5.19');
    expect(lessonForTopic('s3.5.19')?.id).toBe('3-5-19');
    const visuals = visualsFor(v3519.id);
    const screens = lessonScreens(v3519, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3519, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3519.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3519.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 4 and 6 picture their example; page 3's phone is a picture for the page; page 5 and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK007']);
    for (const [i, block] of [[1, 'BLOCK003'], [3, 'BLOCK005'], [5, 'BLOCK007']] as const)
      expect(pageBlockArt(v3519.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3519.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE003']);
  });

  it('fits lesson 3.5.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3520.id)).toBe('s3.5.20');
    expect(lessonForTopic('s3.5.20')?.id).toBe('3-5-20');
    const visuals = visualsFor(v3520.id);
    const screens = lessonScreens(v3520, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3520, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3520.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v3520.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 3 pictures its example; the lists, pages 5 and 6 and the recap are text-only.
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(pageBlockArt(v3520.pages[2], visuals).BLOCK004?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3520.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    // Page 5's three Coach Singh examples are too tall for one screen, so the card continues on the next one.
    const page5 = screens.filter((s) => s.page.page_number === 5);
    const cards = page5.flatMap((s) => s.blocks.flatMap((b) => (b.type === 'example' ? [b] : [])));
    expect(cards.length).toBeGreaterThan(1);
    expect(cards.flatMap((b) => b.examples)).toEqual(v3520.pages[4].content.flatMap((b) => (b.type === 'example' ? b.examples : [])));
    expect(cards.map((b) => b.start)).toEqual(cards.map((_, i) => cards.slice(0, i).reduce((n, b) => n + b.examples.length, 0)));
    expect(page5.at(-1)?.showTakeaway).toBe(true);
  });

  it('fits lesson 3.5.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v3521.id)).toBe('s3.5.21');
    expect(lessonForTopic('s3.5.21')?.id).toBe('3-5-21');
    const visuals = visualsFor(v3521.id);
    const screens = lessonScreens(v3521, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v3521, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v3521.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v3521.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 have a picture each; on the mistake pages (2 to 7) it closes the page with the Key Takeaway.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v3521.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const n of [2, 3, 4, 5, 6, 7])
      expect(screens.filter((s) => s.page.page_number === n).at(-1)).toMatchObject({ blocks: [], showArt: true, showTakeaway: true });
  });

  it('fits lesson 4.1.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v411.id)).toBe('s4.1.01');
    expect(lessonForTopic('s4.1.01')?.id).toBe('4-1-1');
    const visuals = visualsFor(v411.id);
    const screens = lessonScreens(v411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3, 5 and 6 picture their example; page 4's tiles each get an icon; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v411.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK005', 'BLOCK007', 'BLOCK008']);
    for (const [i, block] of [[1, 'BLOCK004'], [2, 'BLOCK005'], [4, 'BLOCK007'], [5, 'BLOCK008']] as const)
      expect(pageBlockArt(v411.pages[i], visuals)[block]?.examples).toHaveLength(1);
    const tiles = parseList((v411.pages[3].content[0] as { items: string[] }).items);
    expect(tiles.layout).toBe('tiles');
    expect(tiles.entries.map((e) => LIST_ICONS[(e.label ?? '').toLowerCase()]).every(Boolean)).toBe(true);
  });

  it('fits lesson 4.1.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v412.id)).toBe('s4.1.02');
    expect(lessonForTopic('s4.1.02')?.id).toBe('4-1-2');
    const visuals = visualsFor(v412.id);
    const screens = lessonScreens(v412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 4 picture their rule's example; page 5's comparison draws one picture per item;
    // page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v412.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005']);
    for (const [i, block] of [[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005']] as const)
      expect(pageBlockArt(v412.pages[i], visuals)[block]?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
  });

  it('fits lesson 4.1.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v413.id)).toBe('s4.1.03');
    expect(lessonForTopic('s4.1.03')?.id).toBe('4-1-3');
    const visuals = visualsFor(v413.id);
    const screens = lessonScreens(v413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v413.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture and page 2's rule pictures both its examples; pages 3 to 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v413.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
    expect(pageBlockArt(v413.pages[1], visuals).BLOCK003?.examples).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v414.id)).toBe('s4.1.04');
    expect(lessonForTopic('s4.1.04')?.id).toBe('4-1-4');
    const visuals = visualsFor(v414.id);
    const screens = lessonScreens(v414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v414.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 4 picture their rule's examples (page 4 only its first); page 5's comparison
    // pictures its first item; page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v414.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005']);
    expect([[1, 'BLOCK003'], [2, 'BLOCK004'], [3, 'BLOCK005']].map(([i, b]) => pageBlockArt(v414.pages[i as number], visuals)[b]?.examples?.filter(Boolean).length)).toEqual([2, 1, 1]);
    expect(visuals?.comparisonArt?.BLOCK006?.map(Boolean)).toEqual([true, false]);
  });

  it('fits lesson 4.1.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v415.id)).toBe('s4.1.05');
    expect(lessonForTopic('s4.1.05')?.id).toBe('4-1-5');
    const visuals = visualsFor(v415.id);
    const screens = lessonScreens(v415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v415.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 4, 5 and 6 picture every example; page 3's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v415.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 2], [4, 'BLOCK006', 2], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v415.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK004).toHaveLength(2);
  });

  it('fits lesson 4.1.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v416.id)).toBe('s4.1.06');
    expect(lessonForTopic('s4.1.06')?.id).toBe('4-1-6');
    const visuals = visualsFor(v416.id);
    const screens = lessonScreens(v416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v416.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; page 2 pictures its example; page 3's comparison draws one picture per item; pages 4 to 6
    // and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v416.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
    expect(pageBlockArt(v416.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(visuals?.comparisonArt?.BLOCK004).toHaveLength(2);
  });

  it('fits lesson 4.1.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v417.id)).toBe('s4.1.07');
    expect(lessonForTopic('s4.1.07')?.id).toBe('4-1-7');
    const visuals = visualsFor(v417.id);
    const screens = lessonScreens(v417, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v417, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v417.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v417.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3, 4 and 6 picture every example; page 5's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v417.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v417.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
  });

  it('fits lesson 4.1.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v418.id)).toBe('s4.1.08');
    expect(lessonForTopic('s4.1.08')?.id).toBe('4-1-8');
    const visuals = visualsFor(v418.id);
    const screens = lessonScreens(v418, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v418, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v418.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v418.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3, 4 and 6 picture every example; page 5's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v418.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK008']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 2], [5, 'BLOCK008', 2]] as const)
      expect(pageBlockArt(v418.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
  });

  it('fits lesson 4.1.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v419.id)).toBe('s4.1.09');
    expect(lessonForTopic('s4.1.09')?.id).toBe('4-1-9');
    const visuals = visualsFor(v419.id);
    const screens = lessonScreens(v419, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v419, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v419.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v419.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example of their rule; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v419.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v419.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4110.id)).toBe('s4.1.10');
    expect(lessonForTopic('s4.1.10')?.id).toBe('4-1-10');
    const visuals = visualsFor(v4110.id);
    const screens = lessonScreens(v4110, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4110, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4110.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4110.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3, 4 and 6 picture every example of their rule; page 5's comparison draws one
    // picture per item; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4110.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006', 'BLOCK008']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK006', 1], [5, 'BLOCK008', 2]] as const)
      expect(pageBlockArt(v4110.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
  });

  it('fits lesson 4.1.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4111.id)).toBe('s4.1.11');
    expect(lessonForTopic('s4.1.11')?.id).toBe('4-1-11');
    const visuals = visualsFor(v4111.id);
    const screens = lessonScreens(v4111, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4111, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4111.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4111.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example of their rule; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4111.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4111.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4112.id)).toBe('s4.1.12');
    expect(lessonForTopic('s4.1.12')?.id).toBe('4-1-12');
    const visuals = visualsFor(v4112.id);
    const screens = lessonScreens(v4112, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4112, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4112.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4112.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture, and page 5's common-mistake card has the shop; pages 2 to 4 picture every example of their
    // rule; page 6's comparison draws one picture per item; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4112.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE005']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 2]] as const)
      expect(pageBlockArt(v4112.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK007).toHaveLength(2);
  });

  it('fits lesson 4.1.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4113.id)).toBe('s4.1.13');
    expect(lessonForTopic('s4.1.13')?.id).toBe('4-1-13');
    const visuals = visualsFor(v4113.id);
    const screens = lessonScreens(v4113, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4113, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4113.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4113.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 5 picture every example; page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4113.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 2], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v4113.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4114.id)).toBe('s4.1.14');
    expect(lessonForTopic('s4.1.14')?.id).toBe('4-1-14');
    const visuals = visualsFor(v4114.id);
    const screens = lessonScreens(v4114, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4114, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4114.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4114.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4114.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK008', 'BLOCK009']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK005', 2], [3, 'BLOCK006', 1], [4, 'BLOCK008', 2], [5, 'BLOCK009', 2]] as const)
      expect(pageBlockArt(v4114.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4115.id)).toBe('s4.1.15');
    expect(lessonForTopic('s4.1.15')?.id).toBe('4-1-15');
    const visuals = visualsFor(v4115.id);
    const screens = lessonScreens(v4115, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4115, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4115.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4115.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 6 (the comparison) have a picture; pages 2 to 5 picture every example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4115.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE006']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v4115.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4116.id)).toBe('s4.1.16');
    expect(lessonForTopic('s4.1.16')?.id).toBe('4-1-16');
    const visuals = visualsFor(v4116.id);
    const screens = lessonScreens(v4116, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4116, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4116.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4116.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4116.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4116.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4117.id)).toBe('s4.1.17');
    expect(lessonForTopic('s4.1.17')?.id).toBe('4-1-17');
    const visuals = visualsFor(v4117.id);
    const screens = lessonScreens(v4117, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4117, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4117.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4117.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3, 4 and 6 picture their example; page 5's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4117.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK005', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v4117.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
  });

  it('fits lesson 4.1.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4118.id)).toBe('s4.1.18');
    expect(lessonForTopic('s4.1.18')?.id).toBe('4-1-18');
    const visuals = visualsFor(v4118.id);
    const screens = lessonScreens(v4118, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4118, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4118.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4118.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4118.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK005', 2], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4118.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4119.id)).toBe('s4.1.19');
    expect(lessonForTopic('s4.1.19')?.id).toBe('4-1-19');
    const visuals = visualsFor(v4119.id);
    const screens = lessonScreens(v4119, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4119, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4119.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4119.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 4, 5 and 6 picture every example; page 3's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4119.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 1], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4119.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK004).toHaveLength(2);
  });

  it('fits lesson 4.1.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4120.id)).toBe('s4.1.20');
    expect(lessonForTopic('s4.1.20')?.id).toBe('4-1-20');
    const visuals = visualsFor(v4120.id);
    const screens = lessonScreens(v4120, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4120, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4120.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4120.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 4, 5 and 6 picture every example; page 3's comparison draws one picture per item;
    // the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4120.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 2], [4, 'BLOCK006', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v4120.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt?.BLOCK004).toHaveLength(2);
  });

  it('fits lesson 4.1.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4121.id)).toBe('s4.1.21');
    expect(lessonForTopic('s4.1.21')?.id).toBe('4-1-21');
    const visuals = visualsFor(v4121.id);
    const screens = lessonScreens(v4121, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4121, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4121.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4121.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 and 6 picture their example; pages 3 to 5 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4121.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v4121.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4122.id)).toBe('s4.1.22');
    expect(lessonForTopic('s4.1.22')?.id).toBe('4-1-22');
    const visuals = visualsFor(v4122.id);
    const screens = lessonScreens(v4122, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4122, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4122.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4122.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 6 (the common mistake) have a picture; pages 2, 4 and 5 picture every example; page 3 and the recap
    // are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4122.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE006']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2]] as const)
      expect(pageBlockArt(v4122.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4123.id)).toBe('s4.1.23');
    expect(lessonForTopic('s4.1.23')?.id).toBe('4-1-23');
    const visuals = visualsFor(v4123.id);
    const screens = lessonScreens(v4123, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4123, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4123.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4123.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 6 picture every example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4123.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 1]] as const)
      expect(pageBlockArt(v4123.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4124.id)).toBe('s4.1.24');
    expect(lessonForTopic('s4.1.24')?.id).toBe('4-1-24');
    const visuals = visualsFor(v4124.id);
    const screens = lessonScreens(v4124, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4124, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4124.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4124.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 4 picture their example; pages 5, 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4124.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK006']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK006', 1]] as const)
      expect(pageBlockArt(v4124.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4125.id)).toBe('s4.1.25');
    expect(lessonForTopic('s4.1.25')?.id).toBe('4-1-25');
    const visuals = visualsFor(v4125.id);
    const screens = lessonScreens(v4125, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4125, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4125.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4125.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 6 (the common mistake) have a picture; pages 2, 4 and 5 picture every example; page 3's comparison
    // and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4125.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE006']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK004', 1], [3, 'BLOCK006', 2], [4, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4125.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.26 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4126.id)).toBe('s4.1.26');
    expect(lessonForTopic('s4.1.26')?.id).toBe('4-1-26');
    const visuals = visualsFor(v4126.id);
    const screens = lessonScreens(v4126, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4126, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4126.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4126.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 4 picture every example; page 6 pictures its second example; page 5's
    // comparison and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4126.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 2], [3, 'BLOCK005', 1]] as const)
      expect(pageBlockArt(v4126.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.exampleArt?.BLOCK007?.map(Boolean)).toEqual([false, true]);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.27 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4127.id)).toBe('s4.1.27');
    expect(lessonForTopic('s4.1.27')?.id).toBe('4-1-27');
    const visuals = visualsFor(v4127.id);
    const screens = lessonScreens(v4127, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4127, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4127.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4127.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 to 4 picture their example; pages 5 and 6 picture their first example; the recap
    // is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4127.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007', 'BLOCK008']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [2, 'BLOCK004', 1], [3, 'BLOCK005', 1]] as const)
      expect(pageBlockArt(v4127.pages[i], visuals)[block]?.examples).toHaveLength(n);
    for (const block of ['BLOCK007', 'BLOCK008'] as const) expect(visuals?.exampleArt?.[block]?.map(Boolean)).toEqual([true, false]);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.28 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4128.id)).toBe('s4.1.28');
    expect(lessonForTopic('s4.1.28')?.id).toBe('4-1-28');
    const visuals = visualsFor(v4128.id);
    const screens = lessonScreens(v4128, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4128, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4128.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4128.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 3 (the common mistake) have a picture; pages 2, 4, 5 and 6 picture every example; the recap is
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v4128.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001', 'PAGE003']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    for (const [i, block, n] of [[1, 'BLOCK003', 1], [3, 'BLOCK005', 1], [4, 'BLOCK006', 2], [5, 'BLOCK007', 2]] as const)
      expect(pageBlockArt(v4128.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.29 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4129.id)).toBe('s4.1.29');
    expect(lessonForTopic('s4.1.29')?.id).toBe('4-1-29');
    const visuals = visualsFor(v4129.id);
    const screens = lessonScreens(v4129, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4129, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4129.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4129.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2, 3 and 5 picture their first example and page 4 both; page 6 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v4129.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    for (const [i, block, n] of [[3, 'BLOCK005', 2]] as const)
      expect(pageBlockArt(v4129.pages[i], visuals)[block]?.examples).toHaveLength(n);
    for (const block of ['BLOCK003', 'BLOCK004', 'BLOCK006'] as const) expect(visuals?.exampleArt?.[block]?.map(Boolean)).toEqual([true, false]);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.30 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4130.id)).toBe('s4.1.30');
    expect(lessonForTopic('s4.1.30')?.id).toBe('4-1-30');
    const visuals = visualsFor(v4130.id);
    const screens = lessonScreens(v4130, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4130, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4130.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4130.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; pages 2 and 4 picture both examples and page 3 its first; page 5's comparison draws one
    // picture per item; page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4130.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005']);
    for (const [i, block, n] of [[1, 'BLOCK003', 2], [3, 'BLOCK005', 2]] as const)
      expect(pageBlockArt(v4130.pages[i], visuals)[block]?.examples).toHaveLength(n);
    expect(visuals?.exampleArt?.BLOCK004?.map(Boolean)).toEqual([true, false, false]);
    expect(visuals?.comparisonArt?.BLOCK006).toHaveLength(2);
  });

  it('fits lesson 4.1.31 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4131.id)).toBe('s4.1.31');
    expect(lessonForTopic('s4.1.31')?.id).toBe('4-1-31');
    const visuals = visualsFor(v4131.id);
    const screens = lessonScreens(v4131, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4131, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4131.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4131.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; page 2 pictures its one example, page 4 its first and pages 5 and 6 their second;
    // page 3 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4131.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK005', 'BLOCK006', 'BLOCK007']);
    expect(pageBlockArt(v4131.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(visuals?.exampleArt?.BLOCK005?.map(Boolean)).toEqual([true, false]);
    for (const block of ['BLOCK006', 'BLOCK007'] as const) expect(visuals?.exampleArt?.[block]?.map(Boolean)).toEqual([false, true]);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.32 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4132.id)).toBe('s4.1.32');
    expect(lessonForTopic('s4.1.32')?.id).toBe('4-1-32');
    const visuals = visualsFor(v4132.id);
    const screens = lessonScreens(v4132, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4132, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4132.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4132.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; page 2 pictures its one example and page 5 its first; pages 3, 4 and 6 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v4132.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK006']);
    expect(pageBlockArt(v4132.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    expect(visuals?.exampleArt?.BLOCK006?.map(Boolean)).toEqual([true, false]);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.1.33 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4133.id)).toBe('s4.1.33');
    expect(lessonForTopic('s4.1.33')?.id).toBe('4-1-33');
    const visuals = visualsFor(v4133.id);
    const screens = lessonScreens(v4133, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4133, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4133.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v4133.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture and page 2 pictures its one example; the comparisons on pages 3, 4 and 6 picture their
    // first item and page 5 both; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4133.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003']);
    expect(pageBlockArt(v4133.pages[1], visuals).BLOCK003?.examples).toHaveLength(1);
    for (const block of ['BLOCK004', 'BLOCK005', 'BLOCK007'] as const)
      expect(visuals?.comparisonArt?.[block]?.map(Boolean)).toEqual([true, false]);
    expect(visuals?.comparisonArt?.BLOCK006?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.1.34 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4134.id)).toBe('s4.1.34');
    expect(lessonForTopic('s4.1.34')?.id).toBe('4-1-34');
    const visuals = visualsFor(v4134.id);
    const screens = lessonScreens(v4134, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4134, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4134.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4134.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture; every comparison pictures both items except page 5, which pictures its first; the recap is
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v4134.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_id)).toEqual(['PAGE001']);
    expect(visuals?.exampleArt).toBeUndefined();
    for (const block of ['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK007'] as const)
      expect(visuals?.comparisonArt?.[block]?.map(Boolean)).toEqual([true, true]);
    expect(visuals?.comparisonArt?.BLOCK006?.map(Boolean)).toEqual([true, false]);
  });

  it('fits lesson 4.1.35 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4135.id)).toBe('s4.1.35');
    expect(lessonForTopic('s4.1.35')?.id).toBe('4-1-35');
    const visuals = visualsFor(v4135.id);
    const screens = lessonScreens(v4135, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4135, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4135.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v4135.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 have a picture each; on the mistake pages (2 to 7) it closes the page with the Key Takeaway.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4135.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    for (const n of [2, 3, 4, 5, 6, 7])
      expect(screens.filter((s) => s.page.page_number === n).at(-1)).toMatchObject({ blocks: [], showArt: true, showTakeaway: true });
  });

  it('fits lesson 4.2.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v421.id)).toBe('s4.2.01');
    expect(lessonForTopic('s4.2.01')?.id).toBe('4-2-1');
    const visuals = visualsFor(v421.id);
    const screens = lessonScreens(v421, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v421, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v421.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v421.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 6 have a picture; the rest, and the recap, are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v421.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 6]);
  });

  it('fits lesson 4.2.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v422.id)).toBe('s4.2.02');
    expect(lessonForTopic('s4.2.02')?.id).toBe('4-2-2');
    const visuals = visualsFor(v422.id);
    const screens = lessonScreens(v422, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v422, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v422.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v422.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 2 have a picture; the rest, and the recap, are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v422.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2]);
  });

  it('fits lesson 4.2.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v423.id)).toBe('s4.2.03');
    expect(lessonForTopic('s4.2.03')?.id).toBe('4-2-3');
    const visuals = visualsFor(v423.id);
    const screens = lessonScreens(v423, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v423, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v423.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v423.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Every page but the comparison (5) and the recap has a picture.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v423.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.2.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v424.id)).toBe('s4.2.04');
    expect(lessonForTopic('s4.2.04')?.id).toBe('4-2-4');
    const visuals = visualsFor(v424.id);
    const screens = lessonScreens(v424, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v424, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v424.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v424.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Every page but the comparison (3) and the recap has a picture.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v424.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5, 6]);
  });

  it('fits lesson 4.2.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v425.id)).toBe('s4.2.05');
    expect(lessonForTopic('s4.2.05')?.id).toBe('4-2-5');
    const visuals = visualsFor(v425.id);
    const screens = lessonScreens(v425, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v425, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v425.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v425.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; the mockup's pages 4 to 6 picture other sentences, so they and the recap are
    // text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v425.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.2.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v426.id)).toBe('s4.2.06');
    expect(lessonForTopic('s4.2.06')?.id).toBe('4-2-6');
    const visuals = visualsFor(v426.id);
    const screens = lessonScreens(v426, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v426, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v426.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    // The page 6 check (nor or or?) asks Q011, its own objective; Q007 (inversion, page 4's) is in the final check.
    expect(v426.checkpoints.at(-1)?.questionIds).toEqual(['Q006', 'Q011']);
    expect(v426.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q007', 'Q012']);
    // Pages 1 to 3 have a picture; the rest, and the recap, are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v426.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.2.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v427.id)).toBe('s4.2.07');
    expect(lessonForTopic('s4.2.07')?.id).toBe('4-2-7');
    const visuals = visualsFor(v427.id);
    const screens = lessonScreens(v427, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v427, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v427.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v427.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the mistake, the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v427.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.2.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v428.id)).toBe('s4.2.08');
    expect(lessonForTopic('s4.2.08')?.id).toBe('4-2-8');
    const visuals = visualsFor(v428.id);
    const screens = lessonScreens(v428, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v428, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v428.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v428.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v428.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v429.id)).toBe('s4.2.09');
    expect(lessonForTopic('s4.2.09')?.id).toBe('4-2-9');
    const visuals = visualsFor(v429.id);
    const screens = lessonScreens(v429, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v429, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v429.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v429.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Every page but the comparison (3) and the recap has a picture.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v429.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5, 6]);
  });

  it('fits lesson 4.2.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4210.id)).toBe('s4.2.10');
    expect(lessonForTopic('s4.2.10')?.id).toBe('4-2-10');
    const visuals = visualsFor(v4210.id);
    const screens = lessonScreens(v4210, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4210, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4210.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4210.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 4 have a picture, and page 3 pictures both its examples; the rest, and the recap, are text-only.
    const pages = visuals?.pages ?? {};
    expect(v4210.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(pageBlockArt(v4210.pages[2], visuals).BLOCK004?.examples?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4211.id)).toBe('s4.2.11');
    expect(lessonForTopic('s4.2.11')?.id).toBe('4-2-11');
    const visuals = visualsFor(v4211.id);
    const screens = lessonScreens(v4211, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4211, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4211.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4211.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the mistake page, page 6 and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4211.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.2.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4212.id)).toBe('s4.2.12');
    expect(lessonForTopic('s4.2.12')?.id).toBe('4-2-12');
    const visuals = visualsFor(v4212.id);
    const screens = lessonScreens(v4212, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4212, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4212.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4212.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4212.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4213.id)).toBe('s4.2.13');
    expect(lessonForTopic('s4.2.13')?.id).toBe('4-2-13');
    const visuals = visualsFor(v4213.id);
    const screens = lessonScreens(v4213, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4213, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4213.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4213.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture; the comparison, the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4213.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
  });

  it('fits lesson 4.2.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4214.id)).toBe('s4.2.14');
    expect(lessonForTopic('s4.2.14')?.id).toBe('4-2-14');
    const visuals = visualsFor(v4214.id);
    const screens = lessonScreens(v4214, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4214, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4214.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4214.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2, 3, 4 and 6 have a picture and page 5's comparison pictures both items; the mockup's page 1 shows
    // someone other than the lesson's Mum, so it and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4214.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([2, 3, 4, 6]);
    expect(visuals?.comparisonArt?.BLOCK006?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4215.id)).toBe('s4.2.15');
    expect(lessonForTopic('s4.2.15')?.id).toBe('4-2-15');
    const visuals = visualsFor(v4215.id);
    const screens = lessonScreens(v4215, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4215, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4215.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4215.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; the mockup's page 4 pictures another sentence, so it, pages 5 and 6 and the recap
    // are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4215.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.2.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4216.id)).toBe('s4.2.16');
    expect(lessonForTopic('s4.2.16')?.id).toBe('4-2-16');
    const visuals = visualsFor(v4216.id);
    const screens = lessonScreens(v4216, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4216, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4216.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4216.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's comparison pictures both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4216.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.comparisonArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4217.id)).toBe('s4.2.17');
    expect(lessonForTopic('s4.2.17')?.id).toBe('4-2-17');
    const visuals = visualsFor(v4217.id);
    const screens = lessonScreens(v4217, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4217, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4217.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4217.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's rule pictures both manner examples; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4217.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.exampleArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4218.id)).toBe('s4.2.18');
    expect(lessonForTopic('s4.2.18')?.id).toBe('4-2-18');
    const visuals = visualsFor(v4218.id);
    const screens = lessonScreens(v4218, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4218, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4218.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4218.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's comparison pictures both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4218.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.comparisonArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4219.id)).toBe('s4.2.19');
    expect(lessonForTopic('s4.2.19')?.id).toBe('4-2-19');
    const visuals = visualsFor(v4219.id);
    const screens = lessonScreens(v4219, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4219, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4219.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4219.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4219.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.2.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4220.id)).toBe('s4.2.20');
    expect(lessonForTopic('s4.2.20')?.id).toBe('4-2-20');
    const visuals = visualsFor(v4220.id);
    const screens = lessonScreens(v4220, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4220, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4220.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4220.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture and page 5's comparison pictures both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4220.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(visuals?.comparisonArt?.BLOCK006?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4221.id)).toBe('s4.2.21');
    expect(lessonForTopic('s4.2.21')?.id).toBe('4-2-21');
    const visuals = visualsFor(v4221.id);
    const screens = lessonScreens(v4221, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4221, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4221.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4221.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture and page 4's comparison pictures both items; page 6 and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4221.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
    expect(visuals?.comparisonArt?.BLOCK005?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4222.id)).toBe('s4.2.22');
    expect(lessonForTopic('s4.2.22')?.id).toBe('4-2-22');
    const visuals = visualsFor(v4222.id);
    const screens = lessonScreens(v4222, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4222, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4222.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4222.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4222.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.2.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4223.id)).toBe('s4.2.23');
    expect(lessonForTopic('s4.2.23')?.id).toBe('4-2-23');
    const visuals = visualsFor(v4223.id);
    const screens = lessonScreens(v4223, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4223, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4223.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4223.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4223.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    // Every page's picture is shown on one of its screens.
    for (const p of v4223.pages.filter((x) => pages[x.page_id]?.art))
      expect([p.page_number, screens.some((s) => s.page.page_id === p.page_id && s.showArt)]).toEqual([p.page_number, true]);
  });

  it('fits lesson 4.2.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4224.id)).toBe('s4.2.24');
    expect(lessonForTopic('s4.2.24')?.id).toBe('4-2-24');
    const visuals = visualsFor(v4224.id);
    const screens = lessonScreens(v4224, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4224, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4224.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4224.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture; page 4, the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4224.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
  });

  it('fits lesson 4.2.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4225.id)).toBe('s4.2.25');
    expect(lessonForTopic('s4.2.25')?.id).toBe('4-2-25');
    const visuals = visualsFor(v4225.id);
    const screens = lessonScreens(v4225, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4225, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4225.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4225.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's comparison pictures both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4225.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.comparisonArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.26 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4226.id)).toBe('s4.2.26');
    expect(lessonForTopic('s4.2.26')?.id).toBe('4-2-26');
    const visuals = visualsFor(v4226.id);
    const screens = lessonScreens(v4226, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4226, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4226.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4226.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4226.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.2.27 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4227.id)).toBe('s4.2.27');
    expect(lessonForTopic('s4.2.27')?.id).toBe('4-2-27');
    const visuals = visualsFor(v4227.id);
    const screens = lessonScreens(v4227, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4227, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4227.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4227.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's comparison pictures both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4227.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.comparisonArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.28 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4228.id)).toBe('s4.2.28');
    expect(lessonForTopic('s4.2.28')?.id).toBe('4-2-28');
    const visuals = visualsFor(v4228.id);
    const screens = lessonScreens(v4228, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4228, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4228.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4228.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture and both comparisons picture both items; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4228.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
    expect(visuals?.comparisonArt?.BLOCK005?.map(Boolean)).toEqual([true, true]);
    expect(visuals?.comparisonArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
  });

  it('fits lesson 4.2.29 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4229.id)).toBe('s4.2.29');
    expect(lessonForTopic('s4.2.29')?.id).toBe('4-2-29');
    const visuals = visualsFor(v4229.id);
    const screens = lessonScreens(v4229, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4229, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4229.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4229.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 4 have a picture; the list, the two mistake pages and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4229.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4]);
    for (const p of v4229.pages.filter((x) => pages[x.page_id]?.art))
      expect([p.page_number, screens.some((s) => s.page.page_id === p.page_id && s.showArt)]).toEqual([p.page_number, true]);
  });

  it('fits lesson 4.2.30 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4230.id)).toBe('s4.2.30');
    expect(lessonForTopic('s4.2.30')?.id).toBe('4-2-30');
    const visuals = visualsFor(v4230.id);
    const screens = lessonScreens(v4230, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4230, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4230.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4230.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 each have a picture; the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4230.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.31 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4231.id)).toBe('s4.2.31');
    expect(lessonForTopic('s4.2.31')?.id).toBe('4-2-31');
    const visuals = visualsFor(v4231.id);
    const screens = lessonScreens(v4231, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4231, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4231.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4231.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4231.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.2.32 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4232.id)).toBe('s4.2.32');
    expect(lessonForTopic('s4.2.32')?.id).toBe('4-2-32');
    const visuals = visualsFor(v4232.id);
    const screens = lessonScreens(v4232, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4232, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4232.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4232.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture and page 6's rule pictures both examples; the comparison and recap are text-only.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4232.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.exampleArt?.BLOCK007?.map(Boolean)).toEqual([true, true]);
    // The app's copy fixes the workbench's "Nobody of the two knew."
    expect(JSON.stringify(v4232raw)).toContain('"explanation":"Neither of the two knew."');
    expect(JSON.stringify(v4232raw)).not.toContain('Nobody of the two');
  });

  it('fits lesson 4.2.33 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4233.id)).toBe('s4.2.33');
    expect(lessonForTopic('s4.2.33')?.id).toBe('4-2-33');
    const visuals = visualsFor(v4233.id);
    const screens = lessonScreens(v4233, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4233, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4233.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4233.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; page 5, the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4233.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.2.34 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4234.id)).toBe('s4.2.34');
    expect(lessonForTopic('s4.2.34')?.id).toBe('4-2-34');
    const visuals = visualsFor(v4234.id);
    const screens = lessonScreens(v4234, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4234, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4234.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4234.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the whether-or-not rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4234.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.35 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4235.id)).toBe('s4.2.35');
    expect(lessonForTopic('s4.2.35')?.id).toBe('4-2-35');
    const visuals = visualsFor(v4235.id);
    const screens = lessonScreens(v4235, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4235, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4235.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4235.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4235.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.36 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4236.id)).toBe('s4.2.36');
    expect(lessonForTopic('s4.2.36')?.id).toBe('4-2-36');
    const visuals = visualsFor(v4236.id);
    const screens = lessonScreens(v4236, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4236, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4236.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4236.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4236.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.37 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4237.id)).toBe('s4.2.37');
    expect(lessonForTopic('s4.2.37')?.id).toBe('4-2-37');
    const visuals = visualsFor(v4237.id);
    const screens = lessonScreens(v4237, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4237, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4237.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4237.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture (page 5's above its comparison); the mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4237.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.2.38 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4238.id)).toBe('s4.2.38');
    expect(lessonForTopic('s4.2.38')?.id).toBe('4-2-38');
    const visuals = visualsFor(v4238.id);
    const screens = lessonScreens(v4238, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4238, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4238.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4238.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture; the three comparisons and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4238.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
  });

  it('fits lesson 4.2.39 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4239.id)).toBe('s4.2.39');
    expect(lessonForTopic('s4.2.39')?.id).toBe('4-2-39');
    const visuals = visualsFor(v4239.id);
    const screens = lessonScreens(v4239, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4239, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4239.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4239.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture; the two comparisons and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4239.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
  });

  it('fits lesson 4.2.40 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4240.id)).toBe('s4.2.40');
    expect(lessonForTopic('s4.2.40')?.id).toBe('4-2-40');
    const visuals = visualsFor(v4240.id);
    const screens = lessonScreens(v4240, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4240, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4240.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4240.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the two mistake pages and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4240.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.2.41 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4241.id)).toBe('s4.2.41');
    expect(lessonForTopic('s4.2.41')?.id).toBe('4-2-41');
    const visuals = visualsFor(v4241.id);
    const screens = lessonScreens(v4241, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4241, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4241.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v4241.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4241.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('fits lesson 4.3.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v431.id)).toBe('s4.3.01');
    expect(lessonForTopic('s4.3.01')?.id).toBe('4-3-1');
    const visuals = visualsFor(v431.id);
    const screens = lessonScreens(v431, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v431, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v431.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v431.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; from page 4 the mockup's pictures don't match the lesson, so the rest is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v431.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.3.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v432.id)).toBe('s4.3.02');
    expect(lessonForTopic('s4.3.02')?.id).toBe('4-3-2');
    const visuals = visualsFor(v432.id);
    const screens = lessonScreens(v432, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v432, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v432.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v432.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v432.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.3.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v434.id)).toBe('s4.3.04');
    expect(lessonForTopic('s4.3.04')?.id).toBe('4-3-4');
    const visuals = visualsFor(v434.id);
    const screens = lessonScreens(v434, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v434, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v434.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v434.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the long-phrase rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v434.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.3.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v435.id)).toBe('s4.3.05');
    expect(lessonForTopic('s4.3.05')?.id).toBe('4-3-5');
    const visuals = visualsFor(v435.id);
    const screens = lessonScreens(v435, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v435, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v435.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v435.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v435.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.3.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v436.id)).toBe('s4.3.06');
    expect(lessonForTopic('s4.3.06')?.id).toBe('4-3-6');
    const visuals = visualsFor(v436.id);
    const screens = lessonScreens(v436, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v436, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v436.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v436.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 each have a picture; the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v436.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.3.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v437.id)).toBe('s4.3.07');
    expect(lessonForTopic('s4.3.07')?.id).toBe('4-3-7');
    const visuals = visualsFor(v437.id);
    const screens = lessonScreens(v437, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v437, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v437.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v437.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture; the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v437.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.3.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v438.id)).toBe('s4.3.08');
    expect(lessonForTopic('s4.3.08')?.id).toBe('4-3-8');
    const visuals = visualsFor(v438.id);
    const screens = lessonScreens(v438, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v438, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v438.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v438.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the possessive rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v438.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.3.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v439.id)).toBe('s4.3.09');
    expect(lessonForTopic('s4.3.09')?.id).toBe('4-3-9');
    const visuals = visualsFor(v439.id);
    const screens = lessonScreens(v439, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v439, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v439.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v439.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture; the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v439.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.3.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4310.id)).toBe('s4.3.10');
    expect(lessonForTopic('s4.3.10')?.id).toBe('4-3-10');
    const visuals = visualsFor(v4310.id);
    const screens = lessonScreens(v4310, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4310, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4310.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4310.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 and 6 have a picture; page 4 (whose mockup picture shows a different example), the comparison and
    // the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4310.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 6]);
  });

  it('fits lesson 4.3.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4311.id)).toBe('s4.3.11');
    expect(lessonForTopic('s4.3.11')?.id).toBe('4-3-11');
    const visuals = visualsFor(v4311.id);
    const screens = lessonScreens(v4311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4311.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the two-example noun + phrase rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4311.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.3.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4312.id)).toBe('s4.3.12');
    expect(lessonForTopic('s4.3.12')?.id).toBe('4-3-12');
    const visuals = visualsFor(v4312.id);
    const screens = lessonScreens(v4312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4312.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the start-or-end comparison, the stay-put rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4312.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.3.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4313.id)).toBe('s4.3.13');
    expect(lessonForTopic('s4.3.13')?.id).toBe('4-3-13');
    const visuals = visualsFor(v4313.id);
    const screens = lessonScreens(v4313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4313.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.3.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4314.id)).toBe('s4.3.14');
    expect(lessonForTopic('s4.3.14')?.id).toBe('4-3-14');
    const visuals = visualsFor(v4314.id);
    const screens = lessonScreens(v4314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the too-many-phrases warning and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4314.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.3.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4315.id)).toBe('s4.3.15');
    expect(lessonForTopic('s4.3.15')?.id).toBe('4-3-15');
    const visuals = visualsFor(v4315.id);
    const screens = lessonScreens(v4315, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4315, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4315.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4315.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 5 and 6 have a picture; the phrase/clause and person comparisons and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4315.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 5, 6]);
  });

  it('fits lesson 4.3.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4316.id)).toBe('s4.3.16');
    expect(lessonForTopic('s4.3.16')?.id).toBe('4-3-16');
    const visuals = visualsFor(v4316.id);
    const screens = lessonScreens(v4316, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4316, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4316.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4316.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 5 have a picture; the five steps, the to-comparison, the -ing rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4316.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 5]);
  });

  it('fits lesson 4.3.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4317.id)).toBe('s4.3.17');
    expect(lessonForTopic('s4.3.17')?.id).toBe('4-3-17');
    const visuals = visualsFor(v4317.id);
    const screens = lessonScreens(v4317, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4317, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4317.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v4317.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4317.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('fits lesson 4.4.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v441.id)).toBe('s4.4.01');
    expect(lessonForTopic('s4.4.01')?.id).toBe('4-4-1');
    const visuals = visualsFor(v441.id);
    const screens = lessonScreens(v441, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v441, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v441.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v441.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the three-jobs list and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v441.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v442.id)).toBe('s4.4.02');
    expect(lessonForTopic('s4.4.02')?.id).toBe('4-4-2');
    const visuals = visualsFor(v442.id);
    const screens = lessonScreens(v442, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v442, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v442.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v442.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the command and list pages (whose mockup pictures show other examples) and the
    // recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v442.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.4.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v443.id)).toBe('s4.4.03');
    expect(lessonForTopic('s4.4.03')?.id).toBe('4-4-3');
    const visuals = visualsFor(v443.id);
    const screens = lessonScreens(v443, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v443, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v443.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v443.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 4 and 5 have a picture; the starter list, the three examples, the nesting rule and the recap are
    // text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v443.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 4, 5]);
  });

  it('fits lesson 4.4.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v444.id)).toBe('s4.4.04');
    expect(lessonForTopic('s4.4.04')?.id).toBe('4-4-4');
    const visuals = visualsFor(v444.id);
    const screens = lessonScreens(v444, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v444, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v444.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v444.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture; the stress comparison, the several-clauses rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v444.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
  });

  it('fits lesson 4.4.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v445.id)).toBe('s4.4.05');
    expect(lessonForTopic('s4.4.05')?.id).toBe('4-4-5');
    const visuals = visualsFor(v445.id);
    const screens = lessonScreens(v445, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v445, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v445.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v445.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the after-an-adjective rule and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v445.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v446.id)).toBe('s4.4.06');
    expect(lessonForTopic('s4.4.06')?.id).toBe('4-4-6');
    const visuals = visualsFor(v446.id);
    const screens = lessonScreens(v446, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v446, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v446.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v446.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the keep-it-next-to-its-noun mistake and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v446.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v447.id)).toBe('s4.4.07');
    expect(lessonForTopic('s4.4.07')?.id).toBe('4-4-7');
    const visuals = visualsFor(v447.id);
    const screens = lessonScreens(v447, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v447, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v447.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v447.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture; the who/whom comparison, the extra-pronoun mistake and the recap are
    // text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v447.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
  });

  it('fits lesson 4.4.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v448.id)).toBe('s4.4.08');
    expect(lessonForTopic('s4.4.08')?.id).toBe('4-4-8');
    const visuals = visualsFor(v448.id);
    const screens = lessonScreens(v448, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v448, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v448.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v448.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v448.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.4.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v449.id)).toBe('s4.4.09');
    expect(lessonForTopic('s4.4.09')?.id).toBe('4-4-9');
    const visuals = visualsFor(v449.id);
    const screens = lessonScreens(v449, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v449, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v449.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v449.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture; the commas comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v449.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.4.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4410.id)).toBe('s4.4.10');
    expect(lessonForTopic('s4.4.10')?.id).toBe('4-4-10');
    const visuals = visualsFor(v4410.id);
    const screens = lessonScreens(v4410, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4410, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4410.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4410.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4410.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.4.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4411.id)).toBe('s4.4.11');
    expect(lessonForTopic('s4.4.11')?.id).toBe('4-4-11');
    const visuals = visualsFor(v4411.id);
    const screens = lessonScreens(v4411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the verb / place-noun comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4411.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4412.id)).toBe('s4.4.12');
    expect(lessonForTopic('s4.4.12')?.id).toBe('4-4-12');
    const visuals = visualsFor(v4412.id);
    const screens = lessonScreens(v4412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4412.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.4.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4413.id)).toBe('s4.4.13');
    expect(lessonForTopic('s4.4.13')?.id).toBe('4-4-13');
    const visuals = visualsFor(v4413.id);
    const screens = lessonScreens(v4413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4413.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4413.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.4.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4414.id)).toBe('s4.4.14');
    expect(lessonForTopic('s4.4.14')?.id).toBe('4-4-14');
    const visuals = visualsFor(v4414.id);
    const screens = lessonScreens(v4414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4414.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture; the so / such comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4414.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.4.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4415.id)).toBe('s4.4.15');
    expect(lessonForTopic('s4.4.15')?.id).toBe('4-4-15');
    const visuals = visualsFor(v4415.id);
    const screens = lessonScreens(v4415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4415.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 5 and 6 have a picture; the condition-words list and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4415.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5, 6]);
  });

  it('fits lesson 4.4.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4416.id)).toBe('s4.4.16');
    expect(lessonForTopic('s4.4.16')?.id).toBe('4-4-16');
    const visuals = visualsFor(v4416.id);
    const screens = lessonScreens(v4416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4416.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4416.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.4.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4417.id)).toBe('s4.4.17');
    expect(lessonForTopic('s4.4.17')?.id).toBe('4-4-17');
    const visuals = visualsFor(v4417.id);
    const screens = lessonScreens(v4417, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4417, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4417.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4417.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a page picture; pages 5 and 6 have one picture per example; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v4417.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(Object.fromEntries(Object.entries(visuals?.exampleArt ?? {}).map(([k, v]) => [k, v.length]))).toEqual({ BLOCK006: 2, BLOCK007: 2 });
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 4.4.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4418.id)).toBe('s4.4.18');
    expect(lessonForTopic('s4.4.18')?.id).toBe('4-4-18');
    const visuals = visualsFor(v4418.id);
    const screens = lessonScreens(v4418, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4418, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4418.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4418.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture; the maybe-true / not-true comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4418.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.4.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4419.id)).toBe('s4.4.19');
    expect(lessonForTopic('s4.4.19')?.id).toBe('4-4-19');
    const visuals = visualsFor(v4419.id);
    const screens = lessonScreens(v4419, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4419, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4419.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4419.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; the two mistake cards and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4419.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
  });

  it('fits lesson 4.4.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4420.id)).toBe('s4.4.20');
    expect(lessonForTopic('s4.4.20')?.id).toBe('4-4-20');
    const visuals = visualsFor(v4420.id);
    const screens = lessonScreens(v4420, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4420, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4420.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4420.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the object-relative page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4420.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4421.id)).toBe('s4.4.21');
    expect(lessonForTopic('s4.4.21')?.id).toBe('4-4-21');
    const visuals = visualsFor(v4421.id);
    const screens = lessonScreens(v4421, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4421, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4421.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4421.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the same-subject mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4421.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.4.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4422.id)).toBe('s4.4.22');
    expect(lessonForTopic('s4.4.22')?.id).toBe('4-4-22');
    const visuals = visualsFor(v4422.id);
    const screens = lessonScreens(v4422, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4422, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4422.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4422.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture; the whoever mistake page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4422.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.4.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4423.id)).toBe('s4.4.23');
    expect(lessonForTopic('s4.4.23')?.id).toBe('4-4-23');
    const visuals = visualsFor(v4423.id);
    const screens = lessonScreens(v4423, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4423, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4423.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4423.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4423.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 5.5.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5525.id)).toBe('s5.5.25');
    expect(lessonForTopic('s5.5.25')?.id).toBe('5-5-25');
    const visuals = visualsFor(v5525.id);
    const screens = lessonScreens(v5525, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5525, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5525.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v5525.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5525.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5524.id)).toBe('s5.5.24');
    expect(lessonForTopic('s5.5.24')?.id).toBe('5-5-24');
    const visuals = visualsFor(v5524.id);
    const screens = lessonScreens(v5524, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5524, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5524.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5524.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture; page 3 (common-mistake cards), pages 5 and 6 (the mockup pictures other
    // examples) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5524.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5523.id)).toBe('s5.5.23');
    expect(lessonForTopic('s5.5.23')?.id).toBe('5-5-23');
    const visuals = visualsFor(v5523.id);
    const screens = lessonScreens(v5523, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5523, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5523.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5523.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 5 have a picture; pages 2, 4 and 6 (cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5523.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5522.id)).toBe('s5.5.22');
    expect(lessonForTopic('s5.5.22')?.id).toBe('5-5-22');
    const visuals = visualsFor(v5522.id);
    const screens = lessonScreens(v5522, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5522, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5522.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5522.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; pages 4 to 6 (the mockup pictures other examples) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5522.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5521.id)).toBe('s5.5.21');
    expect(lessonForTopic('s5.5.21')?.id).toBe('5-5-21');
    const visuals = visualsFor(v5521.id);
    const screens = lessonScreens(v5521, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5521, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5521.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5521.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5521.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5520.id)).toBe('s5.5.20');
    expect(lessonForTopic('s5.5.20')?.id).toBe('5-5-20');
    const visuals = visualsFor(v5520.id);
    const screens = lessonScreens(v5520, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5520, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5520.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5520.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 6 have a picture; pages 3 and 5 (common-mistake cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5520.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5519.id)).toBe('s5.5.19');
    expect(lessonForTopic('s5.5.19')?.id).toBe('5-5-19');
    const visuals = visualsFor(v5519.id);
    const screens = lessonScreens(v5519, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5519, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5519.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5519.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 6 have a picture; pages 2 to 5 (cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5519.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5518.id)).toBe('s5.5.18');
    expect(lessonForTopic('s5.5.18')?.id).toBe('5-5-18');
    const visuals = visualsFor(v5518.id);
    const screens = lessonScreens(v5518, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5518, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5518.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5518.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 6 have a picture; page 3 (its bubble rises into the rule box), pages 4 and 5 (cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5518.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5517.id)).toBe('s5.5.17');
    expect(lessonForTopic('s5.5.17')?.id).toBe('5-5-17');
    const visuals = visualsFor(v5517.id);
    const screens = lessonScreens(v5517, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5517, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5517.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5517.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture; page 5 (a common-mistake card) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5517.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5516.id)).toBe('s5.5.16');
    expect(lessonForTopic('s5.5.16')?.id).toBe('5-5-16');
    const visuals = visualsFor(v5516.id);
    const screens = lessonScreens(v5516, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5516, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5516.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5516.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 2 have a picture; page 3 (its poem title lacks quotation marks), pages 4 to 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5516.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5515.id)).toBe('s5.5.15');
    expect(lessonForTopic('s5.5.15')?.id).toBe('5-5-15');
    const visuals = visualsFor(v5515.id);
    const screens = lessonScreens(v5515, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5515, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5515.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5515.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture; pages 3, 5 and 6 (the mockup's examples differ) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5515.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5514.id)).toBe('s5.5.14');
    expect(lessonForTopic('s5.5.14')?.id).toBe('5-5-14');
    const visuals = visualsFor(v5514.id);
    const screens = lessonScreens(v5514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5514.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5514.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5513.id)).toBe('s5.5.13');
    expect(lessonForTopic('s5.5.13')?.id).toBe('5-5-13');
    const visuals = visualsFor(v5513.id);
    const screens = lessonScreens(v5513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5513.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; pages 4 to 6 (rows of cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5513.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5512.id)).toBe('s5.5.12');
    expect(lessonForTopic('s5.5.12')?.id).toBe('5-5-12');
    const visuals = visualsFor(v5512.id);
    const screens = lessonScreens(v5512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5512.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5512.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5511.id)).toBe('s5.5.11');
    expect(lessonForTopic('s5.5.11')?.id).toBe('5-5-11');
    const visuals = visualsFor(v5511.id);
    const screens = lessonScreens(v5511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5511.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 6 have a picture; pages 4 and 5 (cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5511.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5510.id)).toBe('s5.5.10');
    expect(lessonForTopic('s5.5.10')?.id).toBe('5-5-10');
    const visuals = visualsFor(v5510.id);
    const screens = lessonScreens(v5510, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5510, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5510.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5510.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4, 5 and 6 have a picture; page 3 (a common-mistake card) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5510.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v559.id)).toBe('s5.5.09');
    expect(lessonForTopic('s5.5.09')?.id).toBe('5-5-9');
    const visuals = visualsFor(v559.id);
    const screens = lessonScreens(v559, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v559, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v559.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v559.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v559.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v558.id)).toBe('s5.5.08');
    expect(lessonForTopic('s5.5.08')?.id).toBe('5-5-8');
    const visuals = visualsFor(v558.id);
    const screens = lessonScreens(v558, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v558, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v558.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v558.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; pages 5 and 6 (figures against their cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v558.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v557.id)).toBe('s5.5.07');
    expect(lessonForTopic('s5.5.07')?.id).toBe('5-5-7');
    const visuals = visualsFor(v557.id);
    const screens = lessonScreens(v557, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v557, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v557.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v557.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 4 have a picture and page 2's comparison pictures both items; pages 5, 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v557.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4]);
    expect(visuals?.comparisonArt?.BLOCK003?.length).toBe(2);
    expect(v557.pages[1].content.find((b) => b.block_id === 'BLOCK003')?.type).toBe('comparison');
    expect(visuals?.exampleArt).toBeUndefined();
  });

  it('fits lesson 5.5.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v556.id)).toBe('s5.5.06');
    expect(lessonForTopic('s5.5.06')?.id).toBe('5-5-6');
    const visuals = visualsFor(v556.id);
    const screens = lessonScreens(v556, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v556, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v556.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v556.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 5 and 6 have a picture; page 4 (its art misprints a doubled comma) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v556.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v555.id)).toBe('s5.5.05');
    expect(lessonForTopic('s5.5.05')?.id).toBe('5-5-5');
    const visuals = visualsFor(v555.id);
    const screens = lessonScreens(v555, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v555, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v555.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v555.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture; page 3 (its bubble rises into the rule box), page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v555.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v554.id)).toBe('s5.5.04');
    expect(lessonForTopic('s5.5.04')?.id).toBe('5-5-4');
    const visuals = visualsFor(v554.id);
    const screens = lessonScreens(v554, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v554, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v554.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v554.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; pages 4 to 6 (figures against their cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v554.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v553.id)).toBe('s5.5.03');
    expect(lessonForTopic('s5.5.03')?.id).toBe('5-5-3');
    const visuals = visualsFor(v553.id);
    const screens = lessonScreens(v553, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v553, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v553.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v553.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (figures against its cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v553.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v552.id)).toBe('s5.5.02');
    expect(lessonForTopic('s5.5.02')?.id).toBe('5-5-2');
    const visuals = visualsFor(v552.id);
    const screens = lessonScreens(v552, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v552, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v552.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v552.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; pages 5 and 6 (figures against their cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v552.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.5.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v551.id)).toBe('s5.5.01');
    expect(lessonForTopic('s5.5.01')?.id).toBe('5-5-1');
    const visuals = visualsFor(v551.id);
    const screens = lessonScreens(v551, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v551, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v551.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v551.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 5 have a picture; pages 2, 4 and 6 (figures against their cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v551.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5425.id)).toBe('s5.4.25');
    expect(lessonForTopic('s5.4.25')?.id).toBe('5-4-25');
    const visuals = visualsFor(v5425.id);
    const screens = lessonScreens(v5425, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5425, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5425.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v5425.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Only page 1 has a picture; pages 2 to 7 (common-mistake cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5425.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5424.id)).toBe('s5.4.24');
    expect(lessonForTopic('s5.4.24')?.id).toBe('5-4-24');
    const visuals = visualsFor(v5424.id);
    const screens = lessonScreens(v5424, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5424, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5424.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5424.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5424.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5423.id)).toBe('s5.4.23');
    expect(lessonForTopic('s5.4.23')?.id).toBe('5-4-23');
    const visuals = visualsFor(v5423.id);
    const screens = lessonScreens(v5423, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5423, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5423.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5423.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5423.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5422.id)).toBe('s5.4.22');
    expect(lessonForTopic('s5.4.22')?.id).toBe('5-4-22');
    const visuals = visualsFor(v5422.id);
    const screens = lessonScreens(v5422, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5422, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5422.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5422.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5422.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5421.id)).toBe('s5.4.21');
    expect(lessonForTopic('s5.4.21')?.id).toBe('5-4-21');
    const visuals = visualsFor(v5421.id);
    const screens = lessonScreens(v5421, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5421, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5421.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5421.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; pages 4 to 6 (the mockup pictures other examples) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5421.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5420.id)).toBe('s5.4.20');
    expect(lessonForTopic('s5.4.20')?.id).toBe('5-4-20');
    const visuals = visualsFor(v5420.id);
    const screens = lessonScreens(v5420, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5420, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5420.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5420.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (figures pressed into their bubbles) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5420.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5419.id)).toBe('s5.4.19');
    expect(lessonForTopic('s5.4.19')?.id).toBe('5-4-19');
    const visuals = visualsFor(v5419.id);
    const screens = lessonScreens(v5419, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5419, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5419.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5419.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (a thin strip of heads between two cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5419.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5418.id)).toBe('s5.4.18');
    expect(lessonForTopic('s5.4.18')?.id).toBe('5-4-18');
    const visuals = visualsFor(v5418.id);
    const screens = lessonScreens(v5418, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5418, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5418.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5418.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (figures pressed into their bubbles) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5418.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5417.id)).toBe('s5.4.17');
    expect(lessonForTopic('s5.4.17')?.id).toBe('5-4-17');
    const visuals = visualsFor(v5417.id);
    const screens = lessonScreens(v5417, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5417, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5417.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5417.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; the recap (its boy overlaps the cards) is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5417.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5416.id)).toBe('s5.4.16');
    expect(lessonForTopic('s5.4.16')?.id).toBe('5-4-16');
    const visuals = visualsFor(v5416.id);
    const screens = lessonScreens(v5416, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5416, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5416.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5416.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 5 and 6 have a picture; page 4 (no picture in the mockup) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5416.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5415.id)).toBe('s5.4.15');
    expect(lessonForTopic('s5.4.15')?.id).toBe('5-4-15');
    const visuals = visualsFor(v5415.id);
    const screens = lessonScreens(v5415, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5415, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5415.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5415.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (figures pressed into their bubbles) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5415.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5414.id)).toBe('s5.4.14');
    expect(lessonForTopic('s5.4.14')?.id).toBe('5-4-14');
    const visuals = visualsFor(v5414.id);
    const screens = lessonScreens(v5414, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5414, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5414.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5414.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5414.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5413.id)).toBe('s5.4.13');
    expect(lessonForTopic('s5.4.13')?.id).toBe('5-4-13');
    const visuals = visualsFor(v5413.id);
    const screens = lessonScreens(v5413, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5413, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5413.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5413.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; pages 5 and 6 picture each of their two examples. Only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5413.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt?.BLOCK006).toHaveLength(2);
    expect(visuals?.exampleArt?.BLOCK007).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5412.id)).toBe('s5.4.12');
    expect(lessonForTopic('s5.4.12')?.id).toBe('5-4-12');
    const visuals = visualsFor(v5412.id);
    const screens = lessonScreens(v5412, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5412, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5412.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5412.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture; pages 4 and 6 (the mockup pictures other examples) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5412.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5411.id)).toBe('s5.4.11');
    expect(lessonForTopic('s5.4.11')?.id).toBe('5-4-11');
    const visuals = visualsFor(v5411.id);
    const screens = lessonScreens(v5411, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5411, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5411.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5411.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6's rule pictures its two examples. Only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5411.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt?.BLOCK007).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5410.id)).toBe('s5.4.10');
    expect(lessonForTopic('s5.4.10')?.id).toBe('5-4-10');
    const visuals = visualsFor(v5410.id);
    const screens = lessonScreens(v5410, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5410, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5410.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5410.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6 (figures pressed against their bubbles) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5410.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v549.id)).toBe('s5.4.09');
    expect(lessonForTopic('s5.4.09')?.id).toBe('5-4-9');
    const visuals = visualsFor(v549.id);
    const screens = lessonScreens(v549, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v549, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v549.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v549.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; pages 5 and 6 (figures pressed into their cards) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v549.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v548.id)).toBe('s5.4.08');
    expect(lessonForTopic('s5.4.08')?.id).toBe('5-4-8');
    const visuals = visualsFor(v548.id);
    const screens = lessonScreens(v548, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v548, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v548.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v548.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v548.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v547.id)).toBe('s5.4.07');
    expect(lessonForTopic('s5.4.07')?.id).toBe('5-4-7');
    const visuals = visualsFor(v547.id);
    const screens = lessonScreens(v547, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v547, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v547.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v547.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v547.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v546.id)).toBe('s5.4.06');
    expect(lessonForTopic('s5.4.06')?.id).toBe('5-4-6');
    const visuals = visualsFor(v546.id);
    const screens = lessonScreens(v546, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v546, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v546.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v546.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 3 to 6 have a picture; page 2 (its mockup sign is misspelt) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v546.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v545.id)).toBe('s5.4.05');
    expect(lessonForTopic('s5.4.05')?.id).toBe('5-4-5');
    const visuals = visualsFor(v545.id);
    const screens = lessonScreens(v545, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v545, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v545.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v545.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6's rule pictures its two examples. Only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v545.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt?.BLOCK008).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v544.id)).toBe('s5.4.04');
    expect(lessonForTopic('s5.4.04')?.id).toBe('5-4-4');
    const visuals = visualsFor(v544.id);
    const screens = lessonScreens(v544, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v544, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v544.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v544.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v544.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v543.id)).toBe('s5.4.03');
    expect(lessonForTopic('s5.4.03')?.id).toBe('5-4-3');
    const visuals = visualsFor(v543.id);
    const screens = lessonScreens(v543, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v543, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v543.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v543.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3, 4 and 6 have a picture; pages 2 and 5 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v543.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v542.id)).toBe('s5.4.02');
    expect(lessonForTopic('s5.4.02')?.id).toBe('5-4-2');
    const visuals = visualsFor(v542.id);
    const screens = lessonScreens(v542, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v542, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v542.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v542.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v542.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.4.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v541.id)).toBe('s5.4.01');
    expect(lessonForTopic('s5.4.01')?.id).toBe('5-4-1');
    const visuals = visualsFor(v541.id);
    const screens = lessonScreens(v541, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v541, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v541.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v541.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3, 4 and 6 have a page picture; page 5's two examples each have one. Page 2 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v541.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4, 6]);
    expect(visuals?.exampleArt?.BLOCK006).toHaveLength(2);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5323.id)).toBe('s5.3.23');
    expect(lessonForTopic('s5.3.23')?.id).toBe('5-3-23');
    const visuals = visualsFor(v5323.id);
    const screens = lessonScreens(v5323, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5323, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5323.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5323.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5323.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5322.id)).toBe('s5.3.22');
    expect(lessonForTopic('s5.3.22')?.id).toBe('5-3-22');
    const visuals = visualsFor(v5322.id);
    const screens = lessonScreens(v5322, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5322, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5322.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5322.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5322.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5321.id)).toBe('s5.3.21');
    expect(lessonForTopic('s5.3.21')?.id).toBe('5-3-21');
    const visuals = visualsFor(v5321.id);
    const screens = lessonScreens(v5321, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5321, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5321.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5321.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5321.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5320.id)).toBe('s5.3.20');
    expect(lessonForTopic('s5.3.20')?.id).toBe('5-3-20');
    const visuals = visualsFor(v5320.id);
    const screens = lessonScreens(v5320, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5320, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5320.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5320.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5320.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5319.id)).toBe('s5.3.19');
    expect(lessonForTopic('s5.3.19')?.id).toBe('5-3-19');
    const visuals = visualsFor(v5319.id);
    const screens = lessonScreens(v5319, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5319, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5319.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5319.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture; pages 5, 6 and the recap are text-only (the mockup's scenes there don't match).
    const pages = visuals?.pages ?? {};
    expect(v5319.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5318.id)).toBe('s5.3.18');
    expect(lessonForTopic('s5.3.18')?.id).toBe('5-3-18');
    const visuals = visualsFor(v5318.id);
    const screens = lessonScreens(v5318, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5318, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5318.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5318.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the correcting page and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5318.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5317.id)).toBe('s5.3.17');
    expect(lessonForTopic('s5.3.17')?.id).toBe('5-3-17');
    const visuals = visualsFor(v5317.id);
    const screens = lessonScreens(v5317, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5317, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5317.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5317.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the full-negative page and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5317.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5316.id)).toBe('s5.3.16');
    expect(lessonForTopic('s5.3.16')?.id).toBe('5-3-16');
    const visuals = visualsFor(v5316.id);
    const screens = lessonScreens(v5316, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5316, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5316.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5316.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6 pictures each example; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5316.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5315.id)).toBe('s5.3.15');
    expect(lessonForTopic('s5.3.15')?.id).toBe('5-3-15');
    const visuals = visualsFor(v5315.id);
    const screens = lessonScreens(v5315, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5315, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5315.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5315.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 4 have a picture, page 2's comparison cards have one each, and pages 3, 5 and 6 picture each
    // example; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5315.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 4]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK003']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.3.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5314.id)).toBe('s5.3.14');
    expect(lessonForTopic('s5.3.14')?.id).toBe('5-3-14');
    const visuals = visualsFor(v5314.id);
    const screens = lessonScreens(v5314, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5314, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5314.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5314.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and pages 3 and 5 picture each example; page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5314.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5313.id)).toBe('s5.3.13');
    expect(lessonForTopic('s5.3.13')?.id).toBe('5-3-13');
    const visuals = visualsFor(v5313.id);
    const screens = lessonScreens(v5313, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5313, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5313.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5313.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5313.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5312.id)).toBe('s5.3.12');
    expect(lessonForTopic('s5.3.12')?.id).toBe('5-3-12');
    const visuals = visualsFor(v5312.id);
    const screens = lessonScreens(v5312, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5312, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5312.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5312.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5312.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5311.id)).toBe('s5.3.11');
    expect(lessonForTopic('s5.3.11')?.id).toBe('5-3-11');
    const visuals = visualsFor(v5311.id);
    const screens = lessonScreens(v5311, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5311, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5311.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5311.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5311.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5310.id)).toBe('s5.3.10');
    expect(lessonForTopic('s5.3.10')?.id).toBe('5-3-10');
    const visuals = visualsFor(v5310.id);
    const screens = lessonScreens(v5310, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5310, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5310.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5310.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 5 have a picture, and page 6's two examples have one each; pages 3, 4 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v5310.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v539.id)).toBe('s5.3.09');
    expect(lessonForTopic('s5.3.09')?.id).toBe('5-3-9');
    const visuals = visualsFor(v539.id);
    const screens = lessonScreens(v539, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v539, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v539.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v539.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Text-only until its own mockup is cut.
    expect(visuals?.pages).toEqual({});
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v538.id)).toBe('s5.3.08');
    expect(lessonForTopic('s5.3.08')?.id).toBe('5-3-8');
    const visuals = visualsFor(v538.id);
    const screens = lessonScreens(v538, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v538, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v538.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v538.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3, 4 and 5 have a picture, and page 6's two examples have one each; page 2 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v538.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v537.id)).toBe('s5.3.07');
    expect(lessonForTopic('s5.3.07')?.id).toBe('5-3-7');
    const visuals = visualsFor(v537.id);
    const screens = lessonScreens(v537, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v537, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v537.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v537.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, and the examples on pages 3 and 6 have one each; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v537.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v536.id)).toBe('s5.3.06');
    expect(lessonForTopic('s5.3.06')?.id).toBe('5-3-6');
    const visuals = visualsFor(v536.id);
    const screens = lessonScreens(v536, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v536, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v536.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v536.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 4 and 5 have a picture, and the examples on pages 3 and 6 have one each; page 2 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v536.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v535.id)).toBe('s5.3.05');
    expect(lessonForTopic('s5.3.05')?.id).toBe('5-3-5');
    const visuals = visualsFor(v535.id);
    const screens = lessonScreens(v535, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v535, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v535.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v535.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture, and the examples on pages 5 and 6 have one each; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v535.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007', 'BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v534.id)).toBe('s5.3.04');
    expect(lessonForTopic('s5.3.04')?.id).toBe('5-3-4');
    const visuals = visualsFor(v534.id);
    const screens = lessonScreens(v534, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v534, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v534.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v534.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 4 have a picture, and the examples on pages 2, 3 and 6 have one each; page 5 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v534.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v533.id)).toBe('s5.3.03');
    expect(lessonForTopic('s5.3.03')?.id).toBe('5-3-3');
    const visuals = visualsFor(v533.id);
    const screens = lessonScreens(v533, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v533, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v533.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v533.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, and page 3's two examples have one each; page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v533.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.3.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v532.id)).toBe('s5.3.02');
    expect(lessonForTopic('s5.3.02')?.id).toBe('5-3-2');
    const visuals = visualsFor(v532.id);
    const screens = lessonScreens(v532, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v532, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v532.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v532.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; page 4's comparison items and the examples on pages 5 and 6 have one each.
    const pages = visuals?.pages ?? {};
    expect(v532.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007', 'BLOCK008']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK006']);
  });

  it('fits lesson 5.3.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v531.id)).toBe('s5.3.01');
    expect(lessonForTopic('s5.3.01')?.id).toBe('5-3-1');
    const visuals = visualsFor(v531.id);
    const screens = lessonScreens(v531, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v531, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v531.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v531.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture, and page 5's three examples have one each; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v531.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5224.id)).toBe('s5.2.24');
    expect(lessonForTopic('s5.2.24')?.id).toBe('5-2-24');
    const visuals = visualsFor(v5224.id);
    const screens = lessonScreens(v5224, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5224, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5224.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v5224.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1, 2, 3 and 7 have a picture; pages 4 to 6 (their mockup scenes don't match) and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5224.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 7]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5223.id)).toBe('s5.2.23');
    expect(lessonForTopic('s5.2.23')?.id).toBe('5-2-23');
    const visuals = visualsFor(v5223.id);
    const screens = lessonScreens(v5223, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5223, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5223.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5223.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 4 have a picture; page 2's rule example and page 6's first rule example have one each.
    const pages = visuals?.pages ?? {};
    expect(v5223.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5222.id)).toBe('s5.2.22');
    expect(lessonForTopic('s5.2.22')?.id).toBe('5-2-22');
    const visuals = visualsFor(v5222.id);
    const screens = lessonScreens(v5222, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5222, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5222.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5222.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture, and page 6's two comparison items have one each; the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5222.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK008']);
  });

  it('fits lesson 5.2.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5221.id)).toBe('s5.2.21');
    expect(lessonForTopic('s5.2.21')?.id).toBe('5-2-21');
    const visuals = visualsFor(v5221.id);
    const screens = lessonScreens(v5221, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5221, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5221.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5221.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3 and 5 have a picture; page 2's and page 6's rule examples and page 4's two comparison items have one each.
    const pages = visuals?.pages ?? {};
    expect(v5221.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK003', 'BLOCK008']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK005']);
  });

  it('fits lesson 5.2.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5220.id)).toBe('s5.2.20');
    expect(lessonForTopic('s5.2.20')?.id).toBe('5-2-20');
    const visuals = visualsFor(v5220.id);
    const screens = lessonScreens(v5220, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5220, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5220.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5220.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, and page 6's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v5220.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5219.id)).toBe('s5.2.19');
    expect(lessonForTopic('s5.2.19')?.id).toBe('5-2-19');
    const visuals = visualsFor(v5219.id);
    const screens = lessonScreens(v5219, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5219, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5219.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5219.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture, and page 6's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v5219.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5218.id)).toBe('s5.2.18');
    expect(lessonForTopic('s5.2.18')?.id).toBe('5-2-18');
    const visuals = visualsFor(v5218.id);
    const screens = lessonScreens(v5218, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5218, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5218.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5218.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4, 5 and 6 have a picture; page 3 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5218.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5217.id)).toBe('s5.2.17');
    expect(lessonForTopic('s5.2.17')?.id).toBe('5-2-17');
    const visuals = visualsFor(v5217.id);
    const screens = lessonScreens(v5217, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5217, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5217.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5217.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, and page 3's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v5217.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5216.id)).toBe('s5.2.16');
    expect(lessonForTopic('s5.2.16')?.id).toBe('5-2-16');
    const visuals = visualsFor(v5216.id);
    const screens = lessonScreens(v5216, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5216, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5216.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5216.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 2 to 5 have a picture; page 1 (a misspelt label), page 6 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5216.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5215.id)).toBe('s5.2.15');
    expect(lessonForTopic('s5.2.15')?.id).toBe('5-2-15');
    const visuals = visualsFor(v5215.id);
    const screens = lessonScreens(v5215, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5215, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5215.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5215.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture; page 5 and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5215.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5214.id)).toBe('s5.2.14');
    expect(lessonForTopic('s5.2.14')?.id).toBe('5-2-14');
    const visuals = visualsFor(v5214.id);
    const screens = lessonScreens(v5214, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5214, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5214.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5214.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; page 6's comparison and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v5214.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5213.id)).toBe('s5.2.13');
    expect(lessonForTopic('s5.2.13')?.id).toBe('5-2-13');
    const visuals = visualsFor(v5213.id);
    const screens = lessonScreens(v5213, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5213, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5213.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5213.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture, and page 6's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v5213.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5212.id)).toBe('s5.2.12');
    expect(lessonForTopic('s5.2.12')?.id).toBe('5-2-12');
    const visuals = visualsFor(v5212.id);
    const screens = lessonScreens(v5212, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5212, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5212.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE004', 'PAGE006']);
    expect(v5212.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v5212.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5211.id)).toBe('s5.2.11');
    expect(lessonForTopic('s5.2.11')?.id).toBe('5-2-11');
    const visuals = visualsFor(v5211.id);
    const screens = lessonScreens(v5211, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5211, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5211.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5211.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture; page 3's first example and page 6's two comparison sides have one each.
    const pages = visuals?.pages ?? {};
    expect(v5211.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
  });

  it('fits lesson 5.2.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5210.id)).toBe('s5.2.10');
    expect(lessonForTopic('s5.2.10')?.id).toBe('5-2-10');
    const visuals = visualsFor(v5210.id);
    const screens = lessonScreens(v5210, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5210, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5210.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5210.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture, and pages 5 and 6 have one per example.
    const pages = visuals?.pages ?? {};
    expect(v5210.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007', 'BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v529.id)).toBe('s5.2.09');
    expect(lessonForTopic('s5.2.09')?.id).toBe('5-2-9');
    const visuals = visualsFor(v529.id);
    const screens = lessonScreens(v529, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v529, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v529.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v529.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture, and page 6's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v529.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v528.id)).toBe('s5.2.08');
    expect(lessonForTopic('s5.2.08')?.id).toBe('5-2-8');
    const visuals = visualsFor(v528.id);
    const screens = lessonScreens(v528, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v528, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v528.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v528.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v528.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v527.id)).toBe('s5.2.07');
    expect(lessonForTopic('s5.2.07')?.id).toBe('5-2-7');
    const visuals = visualsFor(v527.id);
    const screens = lessonScreens(v527, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v527, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v527.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v527.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v527.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v526.id)).toBe('s5.2.06');
    expect(lessonForTopic('s5.2.06')?.id).toBe('5-2-6');
    const visuals = visualsFor(v526.id);
    const screens = lessonScreens(v526, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v526, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v526.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v526.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 5 and 6 have a picture; page 4's comparison and the recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v526.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5, 6]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v525.id)).toBe('s5.2.05');
    expect(lessonForTopic('s5.2.05')?.id).toBe('5-2-5');
    const visuals = visualsFor(v525.id);
    const screens = lessonScreens(v525, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v525, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v525.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v525.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture, and page 5's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v525.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v524.id)).toBe('s5.2.04');
    expect(lessonForTopic('s5.2.04')?.id).toBe('5-2-4');
    const visuals = visualsFor(v524.id);
    const screens = lessonScreens(v524, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v524, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v524.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v524.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3, 4 and 6 have a picture, and page 5's two examples have one each.
    const pages = visuals?.pages ?? {};
    expect(v524.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.2.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v523.id)).toBe('s5.2.03');
    expect(lessonForTopic('s5.2.03')?.id).toBe('5-2-3');
    const visuals = visualsFor(v523.id);
    const screens = lessonScreens(v523, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v523, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v523.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v523.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture; the examples on pages 3 and 5 have one each, and page 6's first example has
    // one (the mockup's second has a garbled speech bubble).
    const pages = visuals?.pages ?? {};
    expect(v523.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    const art = visuals?.exampleArt ?? {};
    expect(Object.keys(art)).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    expect(art.BLOCK007?.map(Boolean)).toEqual([true, false]);
  });

  it('fits lesson 5.2.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v522.id)).toBe('s5.2.02');
    expect(lessonForTopic('s5.2.02')?.id).toBe('5-2-2');
    const visuals = visualsFor(v522.id);
    const screens = lessonScreens(v522, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v522, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v522.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v522.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture and page 6's two comparison items have one each; only the recap is text-only.
    const pages = visuals?.pages ?? {};
    expect(v522.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
    expect(visuals?.exampleArt).toBeUndefined();
  });

  it('fits lesson 5.2.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v521.id)).toBe('s5.2.01');
    expect(lessonForTopic('s5.2.01')?.id).toBe('5-2-1');
    const visuals = visualsFor(v521.id);
    const screens = lessonScreens(v521, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v521, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v521.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v521.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture and page 3's three examples have one each; page 6 and the recap are
    // text-only.
    const pages = visuals?.pages ?? {};
    expect(v521.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.1.26 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5126.id)).toBe('s5.1.26');
    expect(lessonForTopic('s5.1.26')?.id).toBe('5-1-26');
    const visuals = visualsFor(v5126.id);
    const screens = lessonScreens(v5126, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5126, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5126.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v5126.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 each have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v5126.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('fits lesson 5.1.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5125.id)).toBe('s5.1.25');
    expect(lessonForTopic('s5.1.25')?.id).toBe('5-1-25');
    const visuals = visualsFor(v5125.id);
    const screens = lessonScreens(v5125, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5125, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5125.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5125.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, the examples on pages 3 and 5 have one each, and so do page 6's two items.
    const pages = visuals?.pages ?? {};
    expect(v5125.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
  });

  it('fits lesson 5.1.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5124.id)).toBe('s5.1.24');
    expect(lessonForTopic('s5.1.24')?.id).toBe('5-1-24');
    const visuals = visualsFor(v5124.id);
    const screens = lessonScreens(v5124, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5124, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5124.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5124.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 2 have a picture and the comparisons on pages 3 and 5 have one per item; pages 4 and 6 are
    // text-only (the mockup pictures other sentences there).
    const pages = visuals?.pages ?? {};
    expect(v5124.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    expect(visuals?.exampleArt).toBeUndefined();
  });

  it('fits lesson 5.1.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5123.id)).toBe('s5.1.23');
    expect(lessonForTopic('s5.1.23')?.id).toBe('5-1-23');
    const visuals = visualsFor(v5123.id);
    const screens = lessonScreens(v5123, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5123, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5123.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5123.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 and 2 have a picture, every example on pages 3, 5 and 6 has one, and so do page 4's comparison items.
    const pages = visuals?.pages ?? {};
    expect(v5123.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK005']);
  });

  it('fits lesson 5.1.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5122.id)).toBe('s5.1.22');
    expect(lessonForTopic('s5.1.22')?.id).toBe('5-1-22');
    const visuals = visualsFor(v5122.id);
    const screens = lessonScreens(v5122, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5122, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5122.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5122.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture, both items of the comparisons on pages 2 to 5 have one, and so do page 6's four examples.
    const pages = visuals?.pages ?? {};
    expect(v5122.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK003', 'BLOCK004', 'BLOCK005', 'BLOCK006']);
    expect(visuals?.exampleArt?.BLOCK007).toHaveLength(4);
  });

  it('fits lesson 5.1.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5121.id)).toBe('s5.1.21');
    expect(lessonForTopic('s5.1.21')?.id).toBe('5-1-21');
    const visuals = visualsFor(v5121.id);
    const screens = lessonScreens(v5121, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5121, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5121.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5121.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture; on pages 3 and 6 only the first example has one (the mockup pictures other
    // sentences for the rest), and page 5 has none.
    const pages = visuals?.pages ?? {};
    expect(v5121.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    const art = visuals?.exampleArt ?? {};
    expect(Object.keys(art)).toEqual(['BLOCK004', 'BLOCK007']);
    expect(art.BLOCK004?.map(Boolean)).toEqual([true, false, false]);
    expect(art.BLOCK007?.map(Boolean)).toEqual([true, false]);
  });

  it('fits lesson 5.1.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5120.id)).toBe('s5.1.20');
    expect(lessonForTopic('s5.1.20')?.id).toBe('5-1-20');
    const visuals = visualsFor(v5120.id);
    const screens = lessonScreens(v5120, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5120, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5120.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5120.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and every example on pages 3, 5 and 6 has one.
    const pages = visuals?.pages ?? {};
    expect(v5120.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.1.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5119.id)).toBe('s5.1.19');
    expect(lessonForTopic('s5.1.19')?.id).toBe('5-1-19');
    const visuals = visualsFor(v5119.id);
    const screens = lessonScreens(v5119, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5119, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5119.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5119.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture, and page 6's rule example has one.
    const pages = visuals?.pages ?? {};
    expect(v5119.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK008']);
    expect(visuals?.comparisonArt).toBeUndefined();
  });

  it('fits lesson 5.1.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5118.id)).toBe('s5.1.18');
    expect(lessonForTopic('s5.1.18')?.id).toBe('5-1-18');
    const visuals = visualsFor(v5118.id);
    const screens = lessonScreens(v5118, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5118, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5118.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5118.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, page 3's examples have one each, and so do page 6's two comparison items.
    const pages = visuals?.pages ?? {};
    expect(v5118.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
  });

  it('fits lesson 5.1.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5117.id)).toBe('s5.1.17');
    expect(lessonForTopic('s5.1.17')?.id).toBe('5-1-17');
    const visuals = visualsFor(v5117.id);
    const screens = lessonScreens(v5117, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5117, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5117.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5117.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, the examples on pages 3 and 5 have one each, and so do page 6's two
    // comparison items.
    const pages = visuals?.pages ?? {};
    expect(v5117.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK007']);
  });

  it('fits lesson 5.1.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5116.id)).toBe('s5.1.16');
    expect(lessonForTopic('s5.1.16')?.id).toBe('5-1-16');
    const visuals = visualsFor(v5116.id);
    const screens = lessonScreens(v5116, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5116, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5116.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5116.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, page 3's two comparison items have one each, and so do the examples on pages
    // 5 and 6.
    const pages = visuals?.pages ?? {};
    expect(v5116.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK004']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5115.id)).toBe('s5.1.15');
    expect(lessonForTopic('s5.1.15')?.id).toBe('5-1-15');
    const visuals = visualsFor(v5115.id);
    const screens = lessonScreens(v5115, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5115, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5115.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5115.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 3, 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v5115.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5114.id)).toBe('s5.1.14');
    expect(lessonForTopic('s5.1.14')?.id).toBe('5-1-14');
    const visuals = visualsFor(v5114.id);
    const screens = lessonScreens(v5114, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5114, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5114.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5114.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, page 3's two comparison items have one each, and so do the examples on pages
    // 5 and 6.
    const pages = visuals?.pages ?? {};
    expect(v5114.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.comparisonArt ?? {})).toEqual(['BLOCK004']);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5113.id)).toBe('s5.1.13');
    expect(lessonForTopic('s5.1.13')?.id).toBe('5-1-13');
    const visuals = visualsFor(v5113.id);
    const screens = lessonScreens(v5113, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5113, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5113.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5113.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // No mockup yet: every page is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    expect(Object.keys(visuals?.pages ?? {})).toEqual([]);
  });

  it('fits lesson 5.1.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5112.id)).toBe('s5.1.12');
    expect(lessonForTopic('s5.1.12')?.id).toBe('5-1-12');
    const visuals = visualsFor(v5112.id);
    const screens = lessonScreens(v5112, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5112, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5112.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5112.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture, and the two examples on pages 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v5112.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v5111.id)).toBe('s5.1.11');
    expect(lessonForTopic('s5.1.11')?.id).toBe('5-1-11');
    const visuals = visualsFor(v5111.id);
    const screens = lessonScreens(v5111, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5111, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v5111.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v5111.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v5111.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v519.id)).toBe('s5.1.09');
    expect(lessonForTopic('s5.1.09')?.id).toBe('5-1-9');
    const visuals = visualsFor(v519.id);
    const screens = lessonScreens(v519, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v519, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v519.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v519.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 3 and 5 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v519.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
  });

  it('fits lesson 5.1.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v518.id)).toBe('s5.1.08');
    expect(lessonForTopic('s5.1.08')?.id).toBe('5-1-8');
    const visuals = visualsFor(v518.id);
    const screens = lessonScreens(v518, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v518, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v518.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v518.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 3 and 5 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v518.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
  });

  it('fits lesson 5.1.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v517.id)).toBe('s5.1.07');
    expect(lessonForTopic('s5.1.07')?.id).toBe('5-1-7');
    const visuals = visualsFor(v517.id);
    const screens = lessonScreens(v517, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v517, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v517.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v517.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 6 have a picture; page 3's two examples and page 5's example have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v517.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 6]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006']);
  });

  it('fits lesson 5.1.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v516.id)).toBe('s5.1.06');
    expect(lessonForTopic('s5.1.06')?.id).toBe('5-1-6');
    const visuals = visualsFor(v516.id);
    const screens = lessonScreens(v516, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v516, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v516.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v516.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 3, 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v516.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v515.id)).toBe('s5.1.05');
    expect(lessonForTopic('s5.1.05')?.id).toBe('5-1-5');
    const visuals = visualsFor(v515.id);
    const screens = lessonScreens(v515, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v515, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v515.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v515.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a picture, and the two examples on pages 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v515.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK006', 'BLOCK007']);
  });

  it('fits lesson 5.1.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v514.id)).toBe('s5.1.04');
    expect(lessonForTopic('s5.1.04')?.id).toBe('5-1-4');
    const visuals = visualsFor(v514.id);
    const screens = lessonScreens(v514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v514.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2 and 4 have a picture, and the two examples on pages 3, 5 and 6 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v514.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004', 'BLOCK007', 'BLOCK008']);
  });

  it('fits lesson 5.1.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v513.id)).toBe('s5.1.03');
    expect(lessonForTopic('s5.1.03')?.id).toBe('5-1-3');
    const visuals = visualsFor(v513.id);
    const screens = lessonScreens(v513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v513.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4, 5 and 6 have a picture, and page 3's two examples have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v513.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5, 6]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
  });

  it('fits lesson 5.1.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v512.id)).toBe('s5.1.02');
    expect(lessonForTopic('s5.1.02')?.id).toBe('5-1-2');
    const visuals = visualsFor(v512.id);
    const screens = lessonScreens(v512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v512.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 4 and 5 have a picture, and page 3's two examples have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v512.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK004']);
  });

  it('fits lesson 5.1.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v511.id)).toBe('s5.1.01');
    expect(lessonForTopic('s5.1.01')?.id).toBe('5-1-1');
    const visuals = visualsFor(v511.id);
    const screens = lessonScreens(v511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v511.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 1 has a picture, and the -ing examples on pages 4 and 5 have one each.
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v511.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1]);
    expect(Object.keys(visuals?.exampleArt ?? {})).toEqual(['BLOCK005', 'BLOCK006']);
  });

  it('fits lesson 4.5.23 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4523.id)).toBe('s4.5.23');
    expect(lessonForTopic('s4.5.23')?.id).toBe('4-5-23');
    const visuals = visualsFor(v4523.id);
    const screens = lessonScreens(v4523, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4523, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4523.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v4523.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1 to 7 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4523.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('fits lesson 4.5.22 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4522.id)).toBe('s4.5.22');
    expect(lessonForTopic('s4.5.22')?.id).toBe('4-5-22');
    const visuals = visualsFor(v4522.id);
    const screens = lessonScreens(v4522, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4522, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4522.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4522.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the could have / might have page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4522.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.21 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4521.id)).toBe('s4.5.21');
    expect(lessonForTopic('s4.5.21')?.id).toBe('4-5-21');
    const visuals = visualsFor(v4521.id);
    const screens = lessonScreens(v4521, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4521, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4521.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4521.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the mockup's page 6 shows another sentence, so it and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4521.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.20 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4520.id)).toBe('s4.5.20');
    expect(lessonForTopic('s4.5.20')?.id).toBe('4-5-20');
    const visuals = visualsFor(v4520.id);
    const screens = lessonScreens(v4520, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4520, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4520.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4520.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the had + subject page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4520.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.19 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4519.id)).toBe('s4.5.19');
    expect(lessonForTopic('s4.5.19')?.id).toBe('4-5-19');
    const visuals = visualsFor(v4519.id);
    const screens = lessonScreens(v4519, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4519, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4519.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4519.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the hope / wish comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4519.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.18 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4518.id)).toBe('s4.5.18');
    expect(lessonForTopic('s4.5.18')?.id).toBe('4-5-18');
    const visuals = visualsFor(v4518.id);
    const screens = lessonScreens(v4518, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4518, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4518.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4518.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the if only + could page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4518.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.17 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4517.id)).toBe('s4.5.17');
    expect(lessonForTopic('s4.5.17')?.id).toBe('4-5-17');
    const visuals = visualsFor(v4517.id);
    const screens = lessonScreens(v4517, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4517, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4517.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4517.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4517.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.5.16 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4516.id)).toBe('s4.5.16');
    expect(lessonForTopic('s4.5.16')?.id).toBe('4-5-16');
    const visuals = visualsFor(v4516.id);
    const screens = lessonScreens(v4516, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4516, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4516.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4516.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the suggestion page (its picture is its own sentences) and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4516.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.15 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4515.id)).toBe('s4.5.15');
    expect(lessonForTopic('s4.5.15')?.id).toBe('4-5-15');
    const visuals = visualsFor(v4515.id);
    const screens = lessonScreens(v4515, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4515, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4515.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4515.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Page 5's title matches its pakoras sentence (the workbench says Rotis).
    expect(v4515.pages[4].title).toBe('Extra Pakoras');
    // Pages 1, 2, 4 and 5 have a picture; the in case / if comparison, just in case and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4515.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 4, 5]);
  });

  it('fits lesson 4.5.14 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4514.id)).toBe('s4.5.14');
    expect(lessonForTopic('s4.5.14')?.id).toBe('4-5-14');
    const visuals = visualsFor(v4514.id);
    const screens = lessonScreens(v4514, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4514, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4514.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4514.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the even if / whether or not comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4514.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.13 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4513.id)).toBe('s4.5.13');
    expect(lessonForTopic('s4.5.13')?.id).toBe('4-5-13');
    const visuals = visualsFor(v4513.id);
    const screens = lessonScreens(v4513, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4513, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4513.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4513.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 2, 3 and 5 have a picture; the if / only if comparison, the inversion page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4513.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 5]);
  });

  it('fits lesson 4.5.12 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4512.id)).toBe('s4.5.12');
    expect(lessonForTopic('s4.5.12')?.id).toBe('4-5-12');
    const visuals = visualsFor(v4512.id);
    const screens = lessonScreens(v4512, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4512, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4512.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4512.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; the mockup's pages 4 and 5 show other sentences, so they, the will / would
    // comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4512.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.5.11 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4511.id)).toBe('s4.5.11');
    expect(lessonForTopic('s4.5.11')?.id).toBe('4-5-11');
    const visuals = visualsFor(v4511.id);
    const screens = lessonScreens(v4511, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4511, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4511.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4511.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the if-or-as-long-as comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4511.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.10 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4510.id)).toBe('s4.5.10');
    expect(lessonForTopic('s4.5.10')?.id).toBe('4-5-10');
    const visuals = visualsFor(v4510.id);
    const screens = lessonScreens(v4510, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4510, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4510.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4510.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4510.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.5.9 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v459.id)).toBe('s4.5.09');
    expect(lessonForTopic('s4.5.09')?.id).toBe('4-5-9');
    const visuals = visualsFor(v459.id);
    const screens = lessonScreens(v459, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v459, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v459.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v459.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the feelings page and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v459.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.8 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v458.id)).toBe('s4.5.08');
    expect(lessonForTopic('s4.5.08')?.id).toBe('4-5-8');
    const visuals = visualsFor(v458.id);
    const screens = lessonScreens(v458, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v458, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v458.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v458.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture; the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v458.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.5.7 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v457.id)).toBe('s4.5.07');
    expect(lessonForTopic('s4.5.07')?.id).toBe('4-5-7');
    const visuals = visualsFor(v457.id);
    const screens = lessonScreens(v457, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v457, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v457.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v457.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v457.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.6 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v456.id)).toBe('s4.5.06');
    expect(lessonForTopic('s4.5.06')?.id).toBe('4-5-6');
    const visuals = visualsFor(v456.id);
    const screens = lessonScreens(v456, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v456, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v456.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v456.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v456.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('fits lesson 4.5.5 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v455.id)).toBe('s4.5.05');
    expect(lessonForTopic('s4.5.05')?.id).toBe('4-5-5');
    const visuals = visualsFor(v455.id);
    const screens = lessonScreens(v455, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v455, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v455.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v455.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 and 6 have a picture; page 5 (a real person's likeness in the mockup) and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v455.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 6]);
  });

  it('fits lesson 4.5.4 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v454.id)).toBe('s4.5.04');
    expect(lessonForTopic('s4.5.04')?.id).toBe('4-5-4');
    const visuals = visualsFor(v454.id);
    const screens = lessonScreens(v454, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v454, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v454.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v454.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 5 have a picture; the comparison and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v454.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5]);
  });

  it('fits lesson 4.5.3 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v453.id)).toBe('s4.5.03');
    expect(lessonForTopic('s4.5.03')?.id).toBe('4-5-3');
    const visuals = visualsFor(v453.id);
    const screens = lessonScreens(v453, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v453, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v453.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v453.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 3 have a picture; the mockup's later pages draw other examples, so they and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v453.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3]);
  });

  it('fits lesson 4.5.2 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v452.id)).toBe('s4.5.02');
    expect(lessonForTopic('s4.5.02')?.id).toBe('4-5-2');
    const visuals = visualsFor(v452.id);
    const screens = lessonScreens(v452, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v452, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v452.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v452.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1, 3, 4 and 5 have a picture; the tense-pair table, commands and questions, and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v452.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 4, 5]);
  });

  it('fits lesson 4.5.1 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v451.id)).toBe('s4.5.01');
    expect(lessonForTopic('s4.5.01')?.id).toBe('4-5-1');
    const visuals = visualsFor(v451.id);
    const screens = lessonScreens(v451, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v451, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v451.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v451.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 4 have a page picture; page 5 has one picture per comparison item; the types table and recap are text-only.
    const pages = visuals?.pages ?? {};
    expect(v451.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4]);
    expect(visuals?.exampleArt).toBeUndefined();
    expect(Object.fromEntries(Object.entries(visuals?.comparisonArt ?? {}).map(([k, v]) => [k, v.length]))).toEqual({ BLOCK006: 2 });
  });

  it('fits lesson 4.4.25 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4425.id)).toBe('s4.4.25');
    expect(lessonForTopic('s4.4.25')?.id).toBe('4-4-25');
    const visuals = visualsFor(v4425.id);
    const screens = lessonScreens(v4425, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4425, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4425.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE007']);
    expect(v4425.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012', 'Q013']);
    // Pages 1, 3, 5, 6 and 7 have a picture; page 2 (its mockup clipboard has a typo), page 4 and the recap are text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4425.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 3, 5, 6, 7]);
  });

  it('fits lesson 4.4.24 on screens, with a check after each dimension and a longer final check', () => {
    expect(curriculumTopicId(v4424.id)).toBe('s4.4.24');
    expect(lessonForTopic('s4.4.24')?.id).toBe('4-4-24');
    const visuals = visualsFor(v4424.id);
    const screens = lessonScreens(v4424, visuals);
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v4424, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    expect(v4424.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE006']);
    expect(v4424.finalCheck?.questionIds).toEqual(['Q008', 'Q009', 'Q010', 'Q011', 'Q012']);
    // Pages 1 to 6 have a picture; only the recap is text-only.
    expect(visuals?.exampleArt).toBeUndefined();
    expect(visuals?.comparisonArt).toBeUndefined();
    const pages = visuals?.pages ?? {};
    expect(v4424.pages.filter((p) => pages[p.page_id]?.art).map((p) => p.page_number)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('splits a tall example card between groups, each part starting at its own pictures', () => {
    const page = v3520.pages[4];
    const card = page.content.find((b) => b.type === 'example');
    if (card?.type !== 'example') throw new Error('expected example');
    expect(splitExamples(card, 10_000)).toEqual([{ ...card, start: 0 }]);
    // A tiny budget gives one group per part; pictures follow their part.
    const tiny = splitExamples(card, 1);
    expect(tiny.map((b) => [b.start, b.examples.length])).toEqual([[0, 1], [1, 1], [2, 1]]);
    const pic = visualsFor(v3520.id)?.exampleArt?.BLOCK004?.[0] ?? null;
    expect(pic).not.toBeNull();
    const art = { examples: [null, pic, null] };
    expect(estimateHeight(tiny[1], art)).toBeGreaterThan(estimateHeight(tiny[0], art));
    expect(estimateHeight(tiny[1], art)).toBeGreaterThan(estimateHeight(tiny[2], art));
  });

  it("draws a rule's examples as an example card under the rule", () => {
    const page = v25.pages.find((p) => p.page_id === 'PAGE003')!;
    const [rule, examples] = screenBlocks(page);
    expect(rule).toMatchObject({ type: 'rule', block_id: 'BLOCK005' });
    expect(rule.type === 'rule' && rule.examples).toBeFalsy();
    expect(examples).toMatchObject({ type: 'example', block_id: 'BLOCK005' });
    expect(examples.type === 'example' && examples.examples.map((e) => e.highlight)).toEqual([['bottles'], ['sand']]);
    // Earlier lessons' rule examples are drawn too (1.2.2 page 5: "We met Neha outside the cinema.").
    const neha = v22.pages.find((p) => p.page_id === 'PAGE005')!;
    expect(lessonScreens(v22, visualsFor(v22.id)).filter((s) => s.page === neha).flatMap((s) => s.blocks.map((b) => b.type))).toContain('example');
  });

  it('fits lesson 1.1.5 on screens, with pictures in row comparisons', () => {
    const screens = lessonScreens(v5, visualsFor(v5.id));
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect([s.page.page_number, packedHeight(v5, s) <= DEFAULT_BUDGET - titleLines(s.page.title) * 37]).toEqual([s.page.page_number, true]);
    // Each example block has its own pictures: page 7's "dry" block has none.
    const art = pageBlockArt(v5.pages[6], visualsFor(v5.id));
    expect([Boolean(art.BLOCK016?.examples), Boolean(art.BLOCK017)]).toEqual([true, false]);
    expect(v5.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE005', 'PAGE011', 'PAGE014', 'PAGE018']);
  });

  it('fits lesson 1.1.4 on screens', () => {
    const screens = lessonScreens(v4, visualsFor(v4.id));
    for (const s of screens.filter((x) => x.blockPart === 'all' && x.blocks.some((b) => b.type !== 'text')))
      expect(packedHeight(v4, s)).toBeLessThanOrEqual(DEFAULT_BUDGET - titleLines(s.page.title) * 37);
    // Summary list, then picture + takeaway; checks follow their dimensions' last pages.
    expect(screens.filter((s) => s.page.page_number === 15).at(-1)).toMatchObject({ blocks: [], showArt: true, showTakeaway: true });
    expect(v4.checkpoints.map((c) => c.afterPageId)).toEqual(['PAGE003', 'PAGE007', 'PAGE009', 'PAGE011', 'PAGE013', 'PAGE015']);
  });
});

describe('lesson flow', () => {
  it('places practice, quick checks and the final check in order', () => {
    const steps = buildSteps(v2, visualsFor(v2.id));
    const questions = steps.flatMap((s) => (s.kind === 'question' ? [`${s.context}:${s.questionId}`] : []));
    expect(questions).toEqual([
      'check:Q001',
      'check:Q002',
      'check:Q003',
      'check:Q004',
      'practice:Q013',
      'practice:Q014',
      'practice:Q015',
      'check:Q005',
      'final:Q016',
      'final:Q017',
      'final:Q018',
      'final:Q019',
      'final:Q020',
      'final:Q021',
    ]);
    // The first quick check follows page 2's last screen.
    const i = steps.findIndex((s) => s.kind === 'question');
    const before = steps[i - 1];
    expect(before.kind === 'screen' && before.screen.page.page_id).toBe('PAGE002');
    expect(steps.at(-1)?.kind).toBe('result');
  });

  it('names the assessment the footer button leads into', () => {
    const ctaAfter = (lesson: Lesson, match: (s: LessonStep) => boolean, last = false) => {
      const steps = buildSteps(lesson, visualsFor(lesson.id));
      const i = last ? steps.findLastIndex(match) : steps.findIndex(match);
      return nextCta(lesson, steps[i + 1]);
    };
    const isQ = (id: string) => (s: LessonStep) => s.kind === 'question' && s.questionId === id;
    const onPage = (n: number) => (s: LessonStep) => s.kind === 'screen' && s.screen.page.page_number === n;
    // 1.1.3: page 3 → quick check (Q001, Q002) → page 4 … page 15 → final check.
    expect(ctaAfter(v3, onPage(3), true)).toBe('check');
    expect(ctaAfter(v3, isQ('Q001'))).toBe('continue');
    expect(ctaAfter(v3, isQ('Q002'))).toBe('continue');
    expect(ctaAfter(v3, onPage(15), true)).toBe('final');
    // 1.1.2's last quick check follows its last page and runs straight into the final check.
    expect(ctaAfter(v2, onPage(16), true)).toBe('check');
    expect(ctaAfter(v2, isQ('Q005'))).toBe('final');
    // After the last final question comes the result; a lesson without a final check offers "Finish".
    expect(ctaAfter(v1, isQ('Q004'))).toBe('continue');
    expect(ctaAfter({ ...v1, finalCheck: null }, onPage(8), true)).toBe('finish');
  });

  it('blocks unanswered questions, locks answers and scores the final check', () => {
    const steps = buildSteps(v1, visualsFor(v1.id));
    const reduce = lessonFlowReducer(steps);
    const run = (state: LessonFlowState, n: number) => Array.from({ length: n }).reduce<LessonFlowState>((s) => reduce(s, { type: 'next' }), state);
    let s = run(initialLessonFlow, 16);
    const step = steps[s.index];
    expect(step.kind === 'question' && step.questionId).toBe('Q001');
    expect(reduce(s, { type: 'next' })).toBe(s); // answer first
    s = reduce(s, { type: 'answer', questionId: 'Q001', answer: { kind: 'choice', id: 'B' } });
    s = reduce(s, { type: 'answer', questionId: 'Q001', answer: { kind: 'choice', id: 'A' } });
    expect(s.answers.Q001).toEqual({ kind: 'choice', id: 'B' });
    s = reduce(s, { type: 'back' });
    expect(s.lastMove).toBe('back');
    expect(reduce(initialLessonFlow, { type: 'back' })).toBe(initialLessonFlow);
    expect(lessonScore(v1, { ...s.answers, Q003: { kind: 'bool', value: true } })).toEqual({ correct: 1, total: 4 });
    expect(reduce(s, { type: 'restart' })).toEqual(initialLessonFlow);
  });
});
