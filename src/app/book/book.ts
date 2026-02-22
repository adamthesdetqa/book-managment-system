import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BookInterface } from '../../models/book.model';
@Component({
  selector: 'app-book',
  imports: [FormsModule],
  templateUrl: './book.html',
  styleUrl: './book.css',
})
export class Book implements BookInterface {

  id: number = Date.now();
  title: string = "";
  author: string = "";
  books: BookInterface[] = [];
  alertMessage: string = "";
  showAlert: boolean = false;

  /**
   * Lifecycle hook that is called after data-bound properties are initialized.
   * Loads the list of books from localStorage (if available) and assigns it to this.books.
   */
  ngOnInit() {
    const storedbooks = localStorage.getItem('books');
    storedbooks && (this.books = JSON.parse(storedbooks));
  }

  /**
   * Adds a new book to the books list.
   * Validates that both title and author fields are filled.
   * If valid, creates a new book object, adds it to the list, updates localStorage,
   * and clears the input fields. Otherwise, displays an alert message.
   */
  addBook() {
    if (this.title.length && this.author.length) {
      const newBook: BookInterface = {
        id: Date.now(),
        title: this.title,
        author: this.author
      };
      this.books.push(newBook);
      localStorage.setItem('books', JSON.stringify(this.books));
      this.title = "";
      this.author = "";
    } else {
      this.displayAlert('Please fill in both title and author fields.');
    }
  }

  /**
   * Displays an alert message to the user for a short duration.
   * Sets the alert message and shows the alert.
   * The alert will automatically disappear after 3 seconds.
   * @param message The message to display in the alert.
   */
  displayAlert(message: string) {
    this.alertMessage = message;
    this.showAlert = true;
    setTimeout(() => {
      this.showAlert = false;
    }, 3000);
  }
  deleteBook(id: number) {
    this.books = this.books.filter(book => book.id !== id);
    localStorage.setItem('books', JSON.stringify(this.books));
  }
}
