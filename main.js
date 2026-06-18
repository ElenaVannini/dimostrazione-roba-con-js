const ComponentsCache = {}

async function renderComponent(type, path) {
    if (!ComponentsCache[path]) {
        const response = await fetch(path)
        ComponentsCache[path] = await response.text()
    }

    const renderer = document.createElement('div')
    renderer.innerHTML = ComponentsCache[path]
    renderer.dataset.type = type

    return document.body.appendChild(renderer)
}

/**
 * toglie tutti gli "id" e "style" dall'svg
 * @param element elemento placeholder che viene rimpiazzato con l'svg
 * @param path percorso dell'svg che rimpiazza
 */
async function render_svg(element, path) {
    element.innerHTML = await fetch(path).then(data => data.text())
    element.parentElement.replaceChild(element.querySelector("svg"), element)

    Array.from(element.getElementsByTagName('*')).forEach(node => {
        node.removeAttribute('id')
        node.removeAttribute('style')
    })
}

const MyComponents = {
    Title: async () => await renderComponent('title', '/components/title/title.html'),
    Menu: async () => await renderComponent('menu', '/components/menu/menu.html'),
    NightButton: async () => await renderComponent('night_button', '/components/night-button/night-button.html'),
    Card: async () => await renderComponent('card', '/components/card/card.html'),
    CardFolder: async () => await renderComponent('card_folder', '/components/card-folder/card-folder.html'),
    CardCarousel: async () => await renderComponent('card_carousel', '/components/card-carousel/card-carousel.html'),
    AboutMe: async () => await renderComponent('about_me', '/components/about-me/about-me.html'),
};

(async () => {

    const TitleData = [
        {
            href: '#about',
            about: 'About Me',
            svg: '/photo/svg/portfolio.svg',
        }
    ]

    const CardCarouselData = [
        {
            src: 'https://picsum.photos/3000/4000?random=7',
            title: 'Prova 1',
            year: 2020
        },
    ]

    const CardFolderData = [
        {
            href: '',
            src: 'https://picsum.photos/3000/4000?random=4',
            svg: '/photo/svg/opere-da-muro.svg',
        },
    ]

    const CardData = [
        {
            href: '',
            src: 'https://picsum.photos/3000/4000?random=1',
            title: 'Card Title 1',
            year: 2020
        },
        {
            src: 'https://picsum.photos/3000/4000?random=2',
            title: 'Card Title 2',
            year: 2021
        },
        {
            src: 'https://picsum.photos/3000/4000?random=3',
            title: 'Card Title 3',
            year: 2022
        }
    ]

    for (const data of TitleData) {
        const title = await MyComponents.Title()

        const link = title.querySelector("a")
        link.href = data.href
        link.innerText = data.about

        await render_svg(title.querySelector('div'), data.svg)


        title.appendChild(await MyComponents.NightButton())
    }

    const menu = await MyComponents.Menu()
    const yearsContainer = menu.querySelector('div.year')

    new Set(CardData.map((data) => data.year))
        .forEach((year) => {
            const btn = yearsContainer.appendChild(document.createElement('button'))
            btn.innerText = year
            btn.addEventListener('click', () => { console.log(year) })
        })

    for (const data of CardCarouselData) {
        const card = await MyComponents.CardCarousel()
        card.querySelector('h2').innerText = data.title
        card.querySelector('img').src = data.src
    }

    for (const data of CardFolderData) {
        const card = await MyComponents.CardFolder()
        card.querySelector('a').href = data.href
        card.querySelector('img').src = data.src
        await render_svg(card.querySelector('div'), data.svg)
    }

    for (const data of CardData) {
        const card = await MyComponents.Card()
        card.querySelector('a').href = data.href
        card.querySelector('h2').innerText = data.title
        card.querySelector('img').src = data.src
    }

    await MyComponents.AboutMe()
})()
