import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { Albo } from './container/albi-constants';
import { URL_MAP } from './container/url-map-constants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'albi-ui';
  public albo: Albo;

  constructor() {

  }

  ngOnInit(): void {
    const urlAlbo = window.location.href;
    console.log(URL_MAP[urlAlbo]);
    this.albo = URL_MAP[urlAlbo];
  }
}
