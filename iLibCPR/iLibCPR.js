
// class for loader and snackbar 
class iLibCPR {
    showLoader(loaderText){
       this.createLoaderTags();
       this.loader_text.innerHTML = loaderText;
       this.loader_modal.style.display = 'block';
    }
    hideLoader(){
        this.loader_modal.style.display = 'none';
        this.elementRemover(this.loader_modal,document.body);
    }

    createLoaderTags(){
        this.loader_modal = this.elementCreator('DIV','iloaderCPR',document.body);
        this.loader_content = this.elementCreator('DIV','iloaderCPR_content',this.loader_modal);
        this.loader_wrapp = this.elementCreator('DIV', 'iloaderCPR_content_wrapper',this.loader_content);
        
        // loader icons
        this.loader_icon = this.elementCreator('DIV','loaderCPR_icon',this.loader_wrapp);
        this.loader_icon_i = this.elementCreator('DIV','loaderCPR1',this.loader_icon);
        this.loader_icon_ii = this.elementCreator('DIV', 'loaderCPR2', this.loader_icon);
        
        // loader text 
        this.loader_text = this.elementCreator('DIV', 'iloaderCPR_text', this.loader_wrapp);

    }
    
    snackbar(msg="Custom Snackbar",t="no-type"){
       this.createSnackbar();
       switch(t){
        case "danger":
            this.isnackbar.style.backgroundColor = "#ffdddd";
            this.isnackbar.style.border = "1px solid #f44336";
            break;
            case "success":
                this.isnackbar.style.backgroundColor = "#ddffdd";
                this.isnackbar.style.border = "1px solid #4CAF50";
                break;
                case "info":
                    this.isnackbar.style.backgroundColor = "#e7f3fe";
                    this.isnackbar.style.border = "1px solid #2196F3";
                    break;
                    case "warning":
                        this.isnackbar.style.backgroundColor = "#ffffcc";
                        this.isnackbar.style.border = "1px solid #ffeb3b";
                        break;
                        default: 
                            this.isnackbar.style.backgroundColor = "white";
                            this.isnackbar.style.border = "1px solid silver";
    }
    this.isnackbar.style.visibility = "visible";
    this.isnackbar.innerHTML = msg;
    let x = this.isnackbar;
    // After 3 seconds, remove the snackbar
    setTimeout(function(){x.style.visibility = 'hidden';document.body.removeChild(x);}, 3000);
    }


    createSnackbar(){
         this.isnackbar = this.elementCreator('DIV', 'snackbar', document.body);
    }
    
    elementCreator(tagType,addClass,appendPlace){
        let tagi = document.createElement(tagType);
        tagi.className = addClass;
        appendPlace.appendChild(tagi);
        return tagi;
    }
    

    elementRemover(tagtype,appendPlace){
        appendPlace.removeChild(tagtype);
    }
}






// class for interactive Table 
class iTable {
    createTableEnv(tableID){        
        // table 
        this.itable = document.getElementById(tableID);
        this.itable.setAttribute('class', 'i_table');
        // table head
        this.itableHead = document.createElement('DIV');
        this.itableHead.setAttribute('class','i_table_head');
        
        this.itableHeadWrap = this.elementCreator('DIV','i_table_head_wrap',this.itableHead);
        
        this.itableTitle = this.elementCreator('DIV','tableTitle',this.itableHeadWrap);

        this.searchInput = this.elementCreator('input','',this.itableHeadWrap);
        this.searchInput.name = 'searchinput';
        this.searchInput.type = 'text';
        this.searchInput.placeholder = 'Search';
        
        this.itable.insertAdjacentElement('beforebegin',this.itableHead);


        // table foot
        this.itableFoot = document.createElement('DIV');

        this.itableFoot.setAttribute('class','i_table_foot');
        this.itableFootWrap = this.elementCreator('DIV','i_table_head_wrap',this.itableFoot);

        this.rowsIndicator = this.elementCreator('DIV','rowsmeter',this.itableFootWrap);
        this.rowsSelection = this.elementCreator('DIV','selectionforrow',this.rowsIndicator);
        
        this.selectLable = this.elementCreator('label','',this.rowsSelection);
        this.selectLable.innerHTML = "Rows: ";
        
        this.selectionTag = this.elementCreator('Select','',this.selectLable);
        this.selectionTag.innerHTML = '<option value="5">5</option><option value="10" selected>10</option><option value="30">30</option><option value="50">50</option><option value="100">100</option>';
        
        this.pageNumber = this.elementCreator('DIV','pagenober',this.rowsIndicator);
        this.pageNumber.innerHTML = "1-10 of 11";
        
        this.pagination = this.elementCreator('DIV', 'paginationBTNss', this.itableFootWrap);
        this.preBtn = this.elementCreator('BUTTON', 'paginationLink', this.pagination);
        this.preBtn.innerHTML = "&lsaquo;";
        this.postBtn = this.elementCreator('BUTTON', 'paginationLink', this.pagination);
        this.postBtn.innerHTML = "&rsaquo;";

        this.itable.insertAdjacentElement('afterend',this.itableFoot);
        

        
        
        
    }

    // adding New UI to table
    iTableExp(tableID){
       this.createTableEnv(tableID);
       let theadtag = this.itable.getElementsByTagName('thead')[0];
       let tfootrows = '<tfoot>' + theadtag.innerHTML + '</tfoot>';
       this.itable.insertAdjacentHTML('beforeend',tfootrows);
       
       let headtr = theadtag.getElementsByTagName('tr');
       let tableCaption = this.itable.getElementsByTagName('caption')[0];
       let tbodytag = this.itable.getElementsByTagName('tbody')[0];
       let bodytr = tbodytag.getElementsByTagName('tr');

       let pages,min_rows = 10, currentpagetab = 1;

       if(tableCaption){
        tableCaption.style.display = 'none';
        this.itableTitle.innerHTML = tableCaption.innerHTML;
       }
       else {
        this.itableTitle.innerHTML = document.title;
       }
       pages = this.pagefinder(min_rows, bodytr.length);
       
       this.itabShower(currentpagetab,pages,min_rows,bodytr,tbodytag);
       

       for(let i =0;i<headtr.length;i++){
        let th = headtr[i].getElementsByTagName('TH');
        for(let j=0;j<th.length;j++){
            th[j].innerHTML += '<span class="i_th_arrow">&#x25b4</span><span class="i_th_arrow">&#x25be</span>';
            th[j].addEventListener('click',()=>{
                this.sortTable(j,headtr,currentpagetab,pages,min_rows,bodytr,tbodytag);
            });
        }
       }

       this.selectionTag.addEventListener('change',()=>{
           min_rows = this.selectionTag.value;
           pages = this.pagefinder(min_rows, bodytr.length);
           console.log(pages);
           this.itabShower(currentpagetab,pages,min_rows,bodytr,tbodytag);
        });
        
        this.preBtn.addEventListener('click',()=>{
           this.itabShower(currentpagetab += -1,pages,min_rows,bodytr,tbodytag);
       });

       this.postBtn.addEventListener('click',()=>{
        this.itabShower(currentpagetab += 1,pages,min_rows,bodytr,tbodytag);
       });

       this.searchInput.addEventListener('keyup',()=>{
        this.tableFilter(currentpagetab,pages,min_rows,bodytr,tbodytag);
       })
    }

    itabShower(currentpage,pages,rowsperpage,bodytr,tbody){
           if(bodytr.length == 0){
            tbody.insertAdjacentHTML('beforebegin','<div class="whenNoRow">No Items!</div>');
           }
           else {
            if(pages == 1){
                this.pagination.style.display = 'none';                
            }
            else{
                this.pagination.style.display = '';
            }

            if(currentpage <= 1){
                this.preBtn.disabled = true;
                this.postBtn.disabled = false;
            }
            
            if(currentpage >= pages){
                this.preBtn.disabled = false;
                this.postBtn.disabled = true;
            }

            if(currentpage > 1 && currentpage < pages){
                this.preBtn.disabled = false;
                this.postBtn.disabled = false;
            }

            if(currentpage > pages){
                currentpage = 1;
            }

            if(currentpage < 1){
                currentpage = pages;
            }
            this.itabDisplayer(currentpage,rowsperpage,bodytr);
           }
    }

    itabDisplayer(currentpage, irowsperpage, rows){
        let start, end, s, e;
        end = irowsperpage * currentpage;
        start = end - irowsperpage;

        for(let k=0;k<rows.length;k++){
            if(k >= start && k < end){
                rows[k].classList.remove("hidden");
            } else {
                rows[k].classList.add("hidden");
            }
        }

        // some code for indicating the number of rows has been shown 
        s = this.updatetexture(start);
        if(end > rows.length){
            e = this.updatetexture(rows.length);
        }
        else {
            e = this.updatetexture(end);
        }
        this.pageNumber.innerHTML = s + "-"+ e + " of " + rows.length; 
    }
    

    updatetexture(i){
        if(i<10){
            i = "0" + i;
        }
        return i;
    }    

    pagefinder(min_rows_to_show,tab_len){
        let frameindex, r;
        r = tab_len % min_rows_to_show;
        if(min_rows_to_show > tab_len){
            return 1;
        }
        else {
            if(r == 0){
                frameindex = parseInt(tab_len/min_rows_to_show);
                return frameindex;
            }
            else {
                frameindex = parseInt(tab_len/min_rows_to_show) + 1;
                return frameindex;
            }
        }
    }

    tableFilter(currentpage,pages,rowsperpage,bodytr,tbody){
        let filter,td,i, j, txtValue;
        filter = this.searchInput.value.toLowerCase();
        for(i=0;i< bodytr.length;i++){
            bodytr[i].classList.add("hidden");
            for(j=0; j<bodytr[i].getElementsByTagName('td').length;j++){
                td = bodytr[i].getElementsByTagName('td')[j];
                if(td){
                    txtValue = td.textContent || td.innerText;
                    if(txtValue.toLowerCase().indexOf(filter) > -1){
                        bodytr[i].classList.remove("hidden");
                        break;
                    }
                }
            }
        }

        if(filter === ""){
            this.itabShower(currentpage,pages,rowsperpage,bodytr,tbody);
        }
    }


    sortTable(column,headtr,currentpage,pages,rowsperpage,bodytr,tbody){
        let switching, i,j, x, y, shouldSwitch, dir, switchcount = 0;
        switching = true;
        dir = 'asc';

        while(switching){
            switching = false;

            for(i = 0;i < (bodytr.length -1);i++){
                shouldSwitch = false;
                x = bodytr[i].getElementsByTagName('TD')[column];
                y = bodytr[i+1].getElementsByTagName('TD')[column];

                if(dir == 'asc'){
                    if(x.innerHTML.toLowerCase() > y.innerHTML.toLowerCase()){
                        shouldSwitch = true;
                        break;
                    }
                }
                else if(dir == 'desc'){
                    if(x.innerHTML.toLowerCase() < y.innerHTML.toLowerCase()){
                        shouldSwitch = true;
                        break;
                    }
                }
            }

            if(shouldSwitch){
                bodytr[i].parentNode.insertBefore(bodytr[i+1], bodytr[i]);
                switching = true;
                switchcount++;
            } else {
                if(switchcount == 0 && dir == 'asc'){
                    dir = 'desc';
                    switching = true
                }
            }
        }

        for(i=0;i<headtr.length;i++){
            let thhs = headtr[i].getElementsByTagName('TH');
            for(j=0;j<thhs.length; j++){
                thhs[j].getElementsByTagName('span')[0].style.display = 'none';
                thhs[j].getElementsByTagName('span')[1].style.display = 'none';    
            }
        }

        if(dir == 'asc'){
            headtr[0].getElementsByTagName('th')[column].getElementsByTagName('span')[0].style.display = 'none';
            headtr[0].getElementsByTagName('th')[column].getElementsByTagName('span')[1].style.display = 'block';
         }
         else if(dir == 'desc'){
            headtr[0].getElementsByTagName('th')[column].getElementsByTagName('span')[1].style.display = 'none';
            headtr[0].getElementsByTagName('th')[column].getElementsByTagName('span')[0].style.display = 'block';
         }
         this.itabShower(currentpage,pages,rowsperpage,bodytr,tbody);

    }

    elementCreator(tagType,addClass,appendPlace){
        let tagi = document.createElement(tagType);
        tagi.className = addClass;
        appendPlace.appendChild(tagi);
        return tagi;
    }
    

    elementRemover(tagtype,appendPlace){
        appendPlace.removeChild(tagtype);
    }

} // Class End

