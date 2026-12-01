
    (function () {

      // window.scriptQueue.push({
      //   file: '/assets/js/unit/list-sort.js',
      //   name: 'ScriptListSort',
      //   attrId: 'unit-19GeICzBcj',
      //   column: '',
      //   type: '2'
      // })
      function initScriptAfterAppInit() {
        window.removeEventListener('appInitEnd', initScriptAfterAppInit);
        window.app.initScriptQueue([
          {
            file: '/assets/js/unit/list-sort.js',
            name: 'ScriptListSort',
            attrId: 'unit-19GeICzBcj',
            column: '',
            type: '2',
		        foldMethod: '',
		        config: '{&#34;_attrs&#34;:{},&#34;type&#34;:&#34;list_sort&#34;,&#34;cacheConfig&#34;:{},&#34;sign&#34;:&#34;aMhmTstGAQ&#34;,&#34;has_nofollow&#34;:0,&#34;column&#34;:&#34;&#34;,&#34;style_type&#34;:2,&#34;fold_method&#34;:&#34;&#34;,&#34;column_type&#34;:1,&#34;column_style&#34;:1}'
          }
        ]);
      }

      window.addEventListener('appInitEnd', initScriptAfterAppInit);
    })();
  