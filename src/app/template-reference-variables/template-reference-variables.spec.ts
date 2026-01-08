import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateReferenceVariables } from './template-reference-variables';

describe('TemplateReferenceVariables', () => {
  let component: TemplateReferenceVariables;
  let fixture: ComponentFixture<TemplateReferenceVariables>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateReferenceVariables]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateReferenceVariables);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
