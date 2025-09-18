import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterLink } from '@angular/router';  // ⬅ import RouterLink

@Component({
  selector: 'app-class-detail',
  standalone: true,
  imports: [RouterLink],   // ⬅ add RouterLink here
  templateUrl: './class-detail.component.html',
  styleUrls: ['./class-detail.component.css']
})
export class ClassDetailComponent {
  classTitle: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.classTitle = this.route.snapshot.paramMap.get('title') || '';
  }
}
