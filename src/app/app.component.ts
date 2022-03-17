import { OnInit } from '@angular/core';
import { Component } from '@angular/core';
import { Albo } from './albi-constants';
import { URL_MAP } from './url-map-constants';
import { ParametersLoadService } from './services/parameters-load.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'albi-ui';
  public albo: Albo;

  constructor(private parametersLoadService: ParametersLoadService) {

  }

  ngOnInit(): void {
    const urlAlbo = window.location.href;
    console.log(urlAlbo);
    if(URL_MAP[urlAlbo]!=undefined){      
      console.log(URL_MAP[urlAlbo]);
      this.albo = URL_MAP[urlAlbo];
    } 
    this.parametersLoadService.loadParameters(this.albo);   
  }


}
