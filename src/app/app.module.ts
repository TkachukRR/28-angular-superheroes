import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainLayoutComponent } from './shared/components/main-layout/main-layout.component';
import { HeaderComponent } from './components/header/header.component';
import { LoginPageComponent } from './components/login-page/login-page.component';
import { LocalStorageService } from './shared/services/localStorage.service';
import { AuthService } from './shared/services/auth.service';
import { UserPageComponent } from './components/user-page/user-page.component';
import { MessageWindowComponent } from './shared/components/message-window/message-window.component';
import { MessageService } from './shared/services/message.service';
import { HeroSearchPageComponent } from './components/hero-search-page/hero-search-page.component';
import { HeroCardComponent } from './shared/components/hero-card/hero-card.component';
import { HeroesPageComponent } from './components/heroes-page/heroes-page.component';
import { HeroesService } from './shared/services/heroes.service';
import { KeyboardComponent } from './shared/components/keyboard/keyboard.component';
import { UserInfoPageComponent } from './components/user-info-page/user-info-page.component';
import { UserHeroesComponent } from './components/user-heroes/user-heroes.component';
import { UserBattlesHistoryComponent } from './components/user-battles-history/user-battles-history.component';
import { UserPowersupsComponent } from './components/user-powersups/user-powersups.component';
import { FavouriteHeroCardComponent } from './components/favourite-hero-card/favourite-hero-card.component';
import { HeroInfoPageComponent } from './shared/components/hero-info-page/hero-info-page.component';
import { BattlePageComponent } from './components/battle-page/battle-page.component';
import { FighterComponent } from './components/fighter/fighter.component';
import { TimerComponent } from './components/timer/timer.component';

@NgModule({ declarations: [
        AppComponent,
        MainLayoutComponent,
        HeaderComponent,
        LoginPageComponent,
        UserPageComponent,
        MessageWindowComponent,
        HeroSearchPageComponent,
        HeroCardComponent,
        HeroesPageComponent,
        KeyboardComponent,
        UserInfoPageComponent,
        UserHeroesComponent,
        UserBattlesHistoryComponent,
        UserPowersupsComponent,
        FavouriteHeroCardComponent,
        HeroInfoPageComponent,
        BattlePageComponent,
        FighterComponent,
        TimerComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule, AppRoutingModule, FormsModule, ReactiveFormsModule], providers: [LocalStorageService, AuthService, MessageService, HeroesService, provideHttpClient(withInterceptorsFromDi())] })
export class AppModule {}
