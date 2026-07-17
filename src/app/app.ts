import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet, RouterLinkActive } from '@angular/router';
import { Product } from './product/product';
import { Category } from './category/category';
import { Customer } from './customer/customer';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, RouterLink, Product, Category, Customer, About, Contact, Home, RouterLinkActive],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  title = signal('WELCOME TO ANGULAR');

  // student
  studentid: number = 100;
  studentname: string = "Tang Ngilang";
  subject: string = "Web Development III";
  dob: Date = new Date("2026-04-16");

  // product
  productID: number = 1;
  productName: string = "Laptop";
  quantity: number = 2;
  price: number = 800;
  amount: number = this.quantity * this.price;
  description: string = "High Performance Laptop";
  createdDate: Date = new Date("2026-04-02");
  category: string = "Computer";
}