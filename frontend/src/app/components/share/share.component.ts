import {Component, Inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {Search} from "../../interfaces/Search";
import {MatFormField, MatLabel} from "@angular/material/form-field";
import {MatInput} from "@angular/material/input";
import {MatOption} from "@angular/material/autocomplete";
import {MatSelect} from "@angular/material/select";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {MatButton} from "@angular/material/button";
import {MatSnackBar} from "@angular/material/snack-bar";
import {SearchService} from "../../services/search.service";

@Component({
  selector: 'app-share',
  standalone: true,
  imports: [
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    ReactiveFormsModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    MatButton,
    MatDialogClose
  ],
  templateUrl: './share.component.html',
  styleUrl: './share.component.css'
})
export class ShareComponent {
  emailForm: FormGroup = new FormGroup({
    email: new FormControl("", [Validators.required, Validators.email]),
  });

  constructor(
    public dialogRef: MatDialogRef<ShareComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Search,
    private _snackBar: MatSnackBar,
    private searchService: SearchService,
  ) {
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

  shareData() {
    const tmp = {
      userId: this.data.userId,
      dateDebut: this.data.dateDebut,
      arrive: this.data.arrive,
      depart: this.data.depart,
      arriveCode: this.data.arriveCode,
      x: this.data.x,
      y: this.data.y,
      trip: this.data.trip.idTrip
    }
    this.searchService.share(this.emailForm.value["email"], tmp).subscribe({
      next: data => {
        this._snackBar.open(`Link to ${this.emailForm.value["email"]}`, 'Fermer');
        this.dialogRef.close();
      },
      error: (err: {error: {status: number, message: string}}) => {
        this._snackBar.open(err.error.message, 'Fermer');
      }
    });
  }
}
