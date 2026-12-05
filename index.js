async function loadResources() {
    const response = await fetch('./resources.json')
    return await response.json()
}

function renderResources(items, container) {
    
    container.replaceChildren()

    if (items.length === 0) {
        const empty = document.createElement('p')
        empty.textContent = 'Ничего не найдено'
        container.append(empty)
        return
    }

    
    items.forEach(resource => {
        const card = document.createElement('article')

        const title = document.createElement('h2')
        title.textContent = resource.title

        const info = document.createElement('p')
        info.textContent = `${resource.category}, ${resource.free ? 'бесплатно' : 'платно'}, ${resource.duration} мин`

        card.append(title, info)
        container.append(card)
    })
}

const container = document.querySelector('.resources')

loadResources().then(resources => {
    renderResources(resources, container)
    console.log('Первый render: ', container.querySelectorAll('article').length)    

    renderResources(resources, container)
    console.log('Повторный render: ', container.querySelectorAll('article').length) 

    renderResources([], container)
    console.log('Пустой список: ', container.querySelectorAll('article').length)    

    renderResources(resources, container)
})