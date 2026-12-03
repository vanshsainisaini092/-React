import {configureStore} from '@reduxjs/toolkit';
import todoReduser from '../feature/todoSlice';
export const store= configureStore({

    reducer:todoReduser
})