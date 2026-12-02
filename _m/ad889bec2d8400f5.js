
    !(function () {
        const pkg = {
            attr_id: "unit-a9MO15lDWh"
        }
        document.querySelectorAll(`#${pkg.attr_id} .contents-table__item-label`).forEach(function (node) {
            node.addEventListener('click', function () {
                node.parentNode.classList.toggle('contents-table__collapse')
            })
        })
        initDrawer()
    })();
    function initDrawer() {
        const moreIcon = document.querySelector('.contents-table_more-icon')
        moreIcon?.addEventListener('click', () => {
            // const videoInner = this.$dom.querySelector('.video-inner')
            // const videoRect = videoInner.getBoundingClientRect()
            let drawer = new Drawer()
            drawer.setOptions({
            title: document.querySelector('.unit-article-contents-table__title_text').innerHTML,
            className: 'modal-more-article-contents-table-two',
            content: document.querySelector('.unit-article-contents-table__content').innerHTML,
            hiddentMask: false
            // bottomVal: videoRect.bottom
            })
            drawer.open()
             document.querySelectorAll(`.modal-more-article-contents-table-two .contents-table__icon-action`).forEach(function (node) {
                node.addEventListener('click', function () {
                    node.parentNode.parentNode.classList.toggle('contents-table__collapse')
                })
            })
            document.querySelectorAll(`.modal-more-article-contents-table-two .h-link`).forEach(function (node) {
                node.addEventListener('click', function () {
                   drawer.close()
                })
            })
        })
  }
