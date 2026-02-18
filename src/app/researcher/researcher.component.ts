import { Component, inject } from '@angular/core';
import { ResearcherService } from '../shared/researcher.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-researcher',
  imports: [ReactiveFormsModule],
  templateUrl: './researcher.component.html',
  styleUrl: './researcher.component.css',
})
export class ResearcherComponent {
  protected readonly api = inject(ResearcherService);
  protected readonly builder = inject(FormBuilder)

  protected researchers: any
  protected showModal = false

  protected researcherForm = this.builder.group({
    full_name: [''],
    specialization: [''],
    affiliation: [''],
    experience_years: ['']
  })

  ngOnInit() {
    this.getResearchers()}

  getResearchers() {
    this.api.getResearchers().subscribe({
      next: (result: any) => {
        console.log(result)
        this.researchers = result.data
      },
		error: (err: any) => {}
      
		})
	}
    
    

startShowModal() {
    this.showModal = true
  }

  startCloseModal() {
    this.showModal = false
  }

  startSave()  {
    console.log('Mentés ...')
    console.log(this.researcherForm.value)
    this.api.addResearchers(this.researcherForm.value).subscribe({
      next: (result: any) => {
        console.log(result)
        this.showModal = false
        this.getResearchers()
      },
      error: (err: any) => {}
    })
  }
  
}
