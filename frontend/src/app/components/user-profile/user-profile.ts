import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user.model';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, Header, Footer],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {
  user: User | null = null;
  editMode = false;
  editForm: User = {} as User;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.user = this.userService.getCurrentUser();
    if (this.user) {
      this.editForm = { ...this.user };
    }
  }

  toggleEditMode() {
    this.editMode = !this.editMode;
    if (this.user) {
      this.editForm = { ...this.user };
    }
  }

  saveProfile() {
    if (this.editForm) {
      this.userService.updateCurrentUser(this.editForm);
      this.user = { ...this.editForm };
      this.editMode = false;
    }
  }

  cancelEdit() {
    this.editMode = false;
    if (this.user) {
      this.editForm = { ...this.user };
    }
  }
}