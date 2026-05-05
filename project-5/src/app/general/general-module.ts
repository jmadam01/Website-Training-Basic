import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navbar } from './navbar/navbar';
import { Hero } from './hero/hero';
import { Footer } from './footer/footer';
import { General } from './general';

@NgModule({
  declarations: [Navbar, Hero, Footer, General],
  imports: [CommonModule],
  exports: [General],
})
export class GeneralModule {}
