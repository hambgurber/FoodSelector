(async () => {
    let foods = (await fetch('./foods.txt').then(async res => await res.text())).split('\n')
    foods = foods.map(food => {
        const foodData = food.split(' | ').map(a => [a.split(/:/)[0], a.split(/:/).slice(1).join(':')])
        return Object.fromEntries(foodData)
    })
    console.log(foods)
    $('#budget').on('input', function () {
        $('label[for="budget"]').text(`budget NT$${$(this).val()} / ¥${$(this).val() / 0.2}`)
    })
    $('input[type="radio"]').on('input', function () {
        $(this).parent().find('input').attr('checked', null)
        $(this).attr('checked', true)
    })
    $('#decide').on('click', () => {
        const nomeat = $('#no-eat').val(),
            spiciness = parseInt($('#spiciness').val()),
            main = $('input[name="main"][checked]').val(),
            isSoup = $('input[name="soup"][checked]').val(),
            heaviness = $('input[name="heaviness"][checked]').val(),
            country = $('input[name="country"][checked]').val(),
            budget = parseInt($('#budget').val()) || Infinity,
            filtered = foods.filter(food => {
                if (food['含肉'] === nomeat) return false;
                if (main !== 'any' && food['主食'] !== main) return false;
                if (isSoup !== 'any' && food['有湯'] !== isSoup) return false;
                if (heaviness !== 'any' && food['炸'] !== heaviness) return false;
                if (country !== 'any' && food['國家'] !== country) return false;
                if (spiciness < parseInt(food?['辣度']?[0])) return false;
                if (
                    (!isNaN(parseInt(food['價位'].replace(' TWD', ''))) ? parseInt(food['價位'].replace(' TWD', '')) : parseInt(food['價位'].replace(' JPY', '')) / 5)
                    > budget) return false;
                return true;
            }), selected = filtered[Math.floor(Math.random() * filtered.length)]
        console.log(spiciness, main, isSoup, heaviness, country, budget)
        if (!selected) return $('#decision').html('条件に合う料理がありません<br>No dish matches<br>沒有符合條件的菜，請放寬條件')
        $('#decision').html(Object.keys(selected).filter(f => f !== 'id').map(f =>
            `${f}: ${f === "價位" ?
                (!isNaN(parseInt(selected[f].replace(' TWD', ''))) ? parseInt(selected[f].replace(' TWD', '')) : parseInt(selected[f].replace(' JPY', '')) / 5) + " TWD / " + (!isNaN(parseInt(selected[f].replace(' TWD', ''))) ? parseInt(selected[f].replace(' TWD', '')) / 0.2 : parseInt(selected[f].replace(' JPY', ''))) + " JPY"
                : selected[f]
            }`
        ).join('<br>'))
    })
})()
