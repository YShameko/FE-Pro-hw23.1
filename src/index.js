"use strict";
import './style.scss';

// ============================================================================================================
fetch('http://localhost:5555')
    .then(resp => resp.text())
    .then(text => {
        console.log('Message from server: ' + text)
    });
