import {Route, Routes as RouterDom } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import TinyTools from '../pages/TinyTools';
import Proyects from '../pages/Proyects';
import React from 'react';

export default function Routes() {
    return(
        <RouterDom>
            <Route path='/' element={<HomePage/>}></Route>
            <Route path='/tinytools' element={<TinyTools/>}></Route>
            <Route path='/projects' element={<Proyects/>}></Route>
        </RouterDom>
    )
}