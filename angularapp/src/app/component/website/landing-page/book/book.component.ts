import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-book',
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {
  moduleName: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.moduleName = this.route.snapshot.paramMap.get('module') || '';
  }
}
