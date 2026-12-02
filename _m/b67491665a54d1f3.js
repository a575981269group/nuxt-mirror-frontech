
;(function(){
    const attrId = 'unit-NxfjaOlxzQ';
    const isM = window.innerWidth < 768
    const isPad = window.innerWidth >= 768 && window.innerWidth < 1200
    let direction = 'bottom'
    if (isM || isPad) {
      direction = 'bottom'
      const dom = document.querySelector('#' + attrId)
      dom && dom.classList.add('unit-detail-album--y', 'unit-detail-album--bottom');
      const unit = dom.querySelector('.unit-product-detail');
      if (unit) {
        unit.setAttribute('before-init', 'true')
        unit.classList.add('unit-product-detail-mobi')
      }
    }
    window.scriptQueue.push({
      file: '/assets/js/unit/product-detail.js?v=2',
      name: 'ScriptProductDetail',
      attrId: 'unit-NxfjaOlxzQ',
      direction: direction,
      _direction: 'bottom',
      show_magnifier: '0',
      price_method: "3",
      attrList: '[]',
      hasBuyOn: Number('0'),
      showContent: '[&#34;title&#34;,&#34;subtitle&#34;,&#34;profile&#34;,&#34;price&#34;,&#34;score&#34;,&#34;like&#34;,&#34;order&#34;,&#34;pattern&#34;,&#34;number&#34;,&#34;trade&#34;,&#34;logistics&#34;,&#34;shippingTime&#34;,&#34;customized&#34;,&#34;size-chart&#34;,&#34;btn&#34;,&#34;matching&#34;,&#34;payment&#34;,&#34;buy-on&#34;]',
      show_quote_list: '0',
      templateStatus: Number('0'),
      videoConfig: '{&#34;_attrs&#34;:{&#34;is_default&#34;:false},&#34;type&#34;:&#34;video&#34;,&#34;cacheConfig&#34;:{},&#34;sign&#34;:&#34;gXtRJoWigm&#34;,&#34;method&#34;:&#34;2&#34;,&#34;method_md&#34;:&#34;2&#34;,&#34;method_xl&#34;:&#34;2&#34;,&#34;icon&#34;:&#34;1&#34;,&#34;loop&#34;:&#34;0&#34;,&#34;muted&#34;:&#34;0&#34;,&#34;auto_hide&#34;:&#34;0&#34;,&#34;autoplay&#34;:&#34;0&#34;,&#34;controls&#34;:&#34;0&#34;,&#34;videoscale&#34;:&#34;&#34;,&#34;videoscale_md&#34;:&#34;&#34;,&#34;videoscale_xl&#34;:&#34;&#34;,&#34;allow_video&#34;:0,&#34;show_mask&#34;:&#34;0&#34;,&#34;opacity&#34;:0.3,&#34;preview_duration&#34;:&#34;3&#34;}',
    })
})();
  