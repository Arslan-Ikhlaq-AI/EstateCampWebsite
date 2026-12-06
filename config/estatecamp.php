<?php

return [

    /*
    |--------------------------------------------------------------------------
    | EstateCamp app
    |--------------------------------------------------------------------------
    |
    | Where the EstateCamp app itself runs. The website never signs anyone in:
    | its "Log in" and "Get started" buttons and its Terms link send people
    | to these pages of the app.
    |
    */

    'app_url' => rtrim((string) env('ESTATECAMP_APP_URL', 'http://localhost:8000'), '/'),

];
