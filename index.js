const lodash = require('lodash');
const axios = require('axios');
const express = require('express');
const minimist = require('minimist');
const moment = require('moment');

// Vulnerable test application for BlackDuck SCA
console.log('Test project with vulnerable npm dependencies');
console.log('lodash version:', lodash.VERSION);
console.log('axios version:', axios.VERSION);
console.log('express version:', express.VERSION);
console.log('moment version:', moment.VERSION);


