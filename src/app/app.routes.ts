import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin-guard';
import { authGuard } from './guards/auth-guard';
import { loginGuard } from './guards/login-guard';
import { dashboardResolver } from './resolver/dashboard-resolver';
import { usersResolver } from './resolver/users-resolver';
import { viewBooksResolver } from './resolver/view-books-resolver';
import { Books } from './pages/books/books';
import { Profile } from './pages/profile/profile';
import { profileResolver } from './resolver/profile-resolver';
import { Bca } from './pages/bca/bca';
import { bcaResolver } from './resolver/bca-resolver';
import { bcomResolver } from './resolver/bcom-resolver';
import { mcaResolver } from './resolver/mca-resolver';
import { Contact } from './pages/admin/contact/contact';
import { contactResolver } from './resolver/contact-resolver';
import { Home } from './pages/home/home';


export const routes: Routes = [
    {
    path:'',
    redirectTo: '/login',
    pathMatch: 'full'
    },
    {
        path:'home',
        loadComponent:()=>import('./pages/home/home').then(m=>m.Home),
        canActivate: [authGuard]
    },
    {
        path:'contact',
        loadComponent:() => import('./pages/contact/contact').then(m => m.Contact),
        canActivate: [authGuard]
    },
    {
        path:'login',
        loadComponent:() => import('./pages/login/login').then(m => m.Login),
        canActivate: [loginGuard]
    },
    {
        path:('signup'),
        loadComponent:() => import('./pages/signup/signup').then(m=>m.Signup)
    },
    {
        path:'forgot-password',
        loadComponent:() => import('./pages/forgot-password/forgot-password').then(m => m.ForgotPassword)
    },
    {
        path:'reset-password/:token',
        loadComponent:() => import('./pages/reset-password/reset-password').then(m => m.ResetPassword)
    },
    {
        path:'profile',
        loadComponent:()=>import('./pages/profile/profile').then(m=>m.Profile),
        resolve :{profile : profileResolver},
        canActivate: [authGuard]
    },
    {
        path:'books',
        loadComponent:()=>import('./pages/books/books').then(m=>m.Books),
        resolve : {Books : viewBooksResolver},
        canActivate: [authGuard]
    },
    {
        path:'bca',
        loadComponent:()=>import('./pages/bca/bca').then(m=>m.Bca),
        resolve : {bca : bcaResolver},
        canActivate: [authGuard]
    },
    {
        path:'bcom',
        loadComponent:()=>import('./pages/bcom/bcom').then(m=>m.Bcom),
        resolve :{bcom : bcomResolver},
        canActivate: [authGuard]
    },
    {
        path:'mca',
        loadComponent:()=>import('./pages/mca/mca').then(m=>m.Mca),
        resolve : {mca : mcaResolver},
        canActivate: [authGuard]
    },
    // {
    //     path:'admin-dashboard',
    //     loadComponent:() => import('./pages/admin/admin-dashboard/admin-dashboard').then(m=>m.AdminDashboard),
    //     // resolve : {stats : dashboardResolver},
    //     canActivate : [adminGuard]
    // },
    {
        path:'admin',
        canActivate :[adminGuard],
        loadComponent:() => import('./pages/admin/admin-layout/admin-layout').then(m=>m.AdminLayout),
        children:[
            {
                path:'dashboard',
                loadComponent:()=>import('./pages/admin/admin-dashboard/admin-dashboard').then(m=>m.AdminDashboard),
                resolve : {stats : dashboardResolver}
            },
            {
                path:'users',
                loadComponent:()=>import('./pages/admin/users-list/users-list').then(m=>m.UsersList),
                resolve : {users :usersResolver}
            },
            {
                path:'add-book',
                loadComponent:()=>import('./pages/admin/add-book/add-book').then(m=>m.AddBook)
            },
            {
                path:'view-books',
                loadComponent:()=>import('./pages/admin/view-books/view-books').then(m=>m.ViewBooks),
                resolve : {Books : viewBooksResolver}
            },
            {
                path:'updatebooks/:id',
                loadComponent:()=>import('./pages/admin/edit-books/edit-books').then(m=>m.EditBooks)
            },
            {
                path:'contact',
                loadComponent:()=>import('./pages/admin/contact/contact').then(m=>m.Contact),
                resolve : {Contact : contactResolver}
            },
            // default admin route
            {
              path: '',
              redirectTo: 'dashboard',
              pathMatch: 'full'
            }

        ]
        
    }
];
