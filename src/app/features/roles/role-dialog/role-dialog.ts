import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';
import { Role } from '../../../core/services/role.service';

@Component({
  selector: 'app-role-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule
  ],
  templateUrl: './role-dialog.html',
  styleUrls: ['./role-dialog.scss']
})
export class RoleDialogComponent {
  form: FormGroup;
  pages = ['Dashboard', 'Users', 'Roles'];
  features = ['Add User', 'Edit User', 'Delete User'];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<RoleDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { role: Role | null }
  ) {
    this.form = this.fb.group({
      id: [this.data.role?.id],
      name: [this.data.role?.name || '', Validators.required],
      permissions: this.fb.group({
        pages: this.fb.array(this.pages.map(page => this.data.role?.permissions.pages.includes(page))),
        features: this.fb.array(this.features.map(feature => this.data.role?.permissions.features.includes(feature)))
      })
    });
  }

  get pagesFormArray(): FormArray {
    return (this.form.get('permissions') as FormGroup).get('pages') as FormArray;
  }

  get featuresFormArray(): FormArray {
    return (this.form.get('permissions') as FormGroup).get('features') as FormArray;
  }

  onCancel(): void {
    this.dialogRef.close();
  }

    onSave(): void {

      if (this.form.valid) {

        const value = this.form.value;

        const role: Role = {

          id: value.id,

          name: value.name,

          permissions: {

            pages: this.pages.filter((_, i) => value.permissions.pages[i]),

            features: this.features.filter((_, i) => value.permissions.features[i])

          }

        };

        this.dialogRef.close(role);

      }

    }
}  