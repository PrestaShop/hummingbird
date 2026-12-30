/**
 * For the full copyright and license information, please view the
 * LICENSE.md file that was distributed with this source code.
 */

import {target} from 'nouislider';
import EVENTS from '@constants/events-map';
import {facetedsearch as FacetedSearchMap} from '@constants/selectors-map';
import resetHTMLBodyContent from '@helpers/resetBody';
import {initSliders} from '@js/modules/facetedsearch';
import filterHandler from '@js/modules/facetedsearch/filter-handler';

jest.mock('@js/modules/facetedsearch/filter-handler');

interface SliderData {
  min: number;
  max: number;
  unit: string;
  specifications: {
    currencySymbol: string;
    numberSymbols: string[];
    positivePattern: string;
    minFractionDigits: number;
  } | null;
}

const renderSlider = ({
  min, max, unit, specifications,
}: SliderData): target => {
  resetHTMLBodyContent(`
    <div class="js-faceted-filter-slider">
      <div
        class="js-faceted-slider-container"
        data-slider-min="${min}"
        data-slider-max="${max}"
        data-slider-values="null"
        data-slider-unit="${unit}"
        data-slider-specifications='${JSON.stringify(specifications)}'
      ></div>
      <div class="js-faceted-values"></div>
    </div>
  `);

  return document.querySelector(FacetedSearchMap.rangeContainer) as target;
};

const getText = () => document.querySelector(FacetedSearchMap.rangeValues)?.textContent;

const euro: SliderData = {
  min: 10,
  max: 1490,
  unit: '€',
  specifications: {
    currencySymbol: '€',
    numberSymbols: [',', '.'],
    positivePattern: '#,##0.00\u00a0¤',
    minFractionDigits: 2,
  },
};

const dollar: SliderData = {
  min: 10,
  max: 1490,
  unit: '$',
  specifications: {
    currencySymbol: '$',
    numberSymbols: ['.', ','],
    positivePattern: '¤#,##0.00',
    minFractionDigits: 2,
  },
};

const weight: SliderData = {
  min: 1,
  max: 8,
  unit: 'kg',
  specifications: null,
};

describe('initSliders', () => {
  beforeAll(() => {
    window.Theme = {events: EVENTS, selectors: {facetedsearch: FacetedSearchMap}};
  });

  beforeEach(() => jest.clearAllMocks());

  it.each([
    ['a suffix currency with comma decimals', euro, '10,00 € - 1.490,00 €'],
    ['a prefix currency', dollar, '$10.00 - $1,490.00'],
    ['a slider without specifications', weight, '1.00 kg - 8.00 kg'],
  ])('should format the values of %s', (name, data, expected) => {
    renderSlider(data);
    initSliders();

    expect(getText()).toBe(expected);
  });

  it('should use the new format when the slider is initialized again', () => {
    const container = renderSlider(euro);
    initSliders();
    container.dataset.sliderSpecifications = JSON.stringify(dollar.specifications);
    initSliders();
    container.noUiSlider?.set([20, 1200]);

    expect(getText()).toBe('$20.00 - $1,200.00');
  });

  it('should pass plain numbers to the filter handler', () => {
    const container = renderSlider(euro);
    initSliders();
    container.noUiSlider?.set([20, 1200]);

    expect(filterHandler).toHaveBeenLastCalledWith(['20.00', '1200.00'], expect.anything());
  });
});
