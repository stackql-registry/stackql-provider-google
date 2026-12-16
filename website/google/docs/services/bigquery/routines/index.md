--- 
title: routines
hide_title: false
hide_table_of_contents: false
keywords:
  - routines
  - bigquery
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the routines resource in the google bigquery service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists a <code>routines</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="routines" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.bigquery.routines" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="arguments" /></td>
    <td><code>array</code></td>
    <td>Optional.</td>
</tr>
<tr>
    <td><CopyableCode code="buildStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The build status of the routine. This field is only applicable to Python UDFs. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: RoutineBuildStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time when this routine was created, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="dataGovernanceType" /></td>
    <td><code>string</code></td>
    <td>Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask). (DATA_GOVERNANCE_TYPE_UNSPECIFIED, DATA_MASKING)</td>
</tr>
<tr>
    <td><CopyableCode code="definitionBody" /></td>
    <td><code>string</code></td>
    <td>Required. The body of the routine. For functions, this is the expression in the AS clause. If `language = "SQL"`, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\n", y))` The definition_body is `concat(x, "\n", y)` (\n is not replaced with linebreak). If `language="JAVASCRIPT"`, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS 'return "\n";\n'` The definition_body is `return "\n";\n` Note that both \n are replaced with linebreaks. If `definition_body` references another routine, then that routine must be fully qualified with its project ID.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the routine, if defined.</td>
</tr>
<tr>
    <td><CopyableCode code="determinismLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. The determinism level of the JavaScript UDF, if defined. (DETERMINISM_LEVEL_UNSPECIFIED, DETERMINISTIC, NOT_DETERMINISTIC)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A hash of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="externalRuntimeOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for the runtime of the external system executing the routine. This field is only applicable for Python UDFs. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: ExternalRuntimeOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="importedLibraries" /></td>
    <td><code>array</code></td>
    <td>Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.</td>
</tr>
<tr>
    <td><CopyableCode code="language" /></td>
    <td><code>string</code></td>
    <td>Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise. (LANGUAGE_UNSPECIFIED, SQL, JAVASCRIPT, PYTHON, JAVA, SCALA)</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time when this routine was last modified, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="pythonOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for the Python UDF. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: PythonOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="remoteFunctionOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Remote function specific options. (id: RemoteFunctionOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="returnTableType" /></td>
    <td><code>object</code></td>
    <td>Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time. (id: StandardSqlTableType)</td>
</tr>
<tr>
    <td><CopyableCode code="returnType" /></td>
    <td><code>object</code></td>
    <td>The data type of a variable such as a function argument. Examples include: * INT64: `&#123;"typeKind": "INT64"&#125;` * ARRAY: &#123; "typeKind": "ARRAY", "arrayElementType": &#123;"typeKind": "STRING"&#125; &#125; * STRUCT&gt;: &#123; "typeKind": "STRUCT", "structType": &#123; "fields": [ &#123; "name": "x", "type": &#123;"typeKind": "STRING"&#125; &#125;, &#123; "name": "y", "type": &#123; "typeKind": "ARRAY", "arrayElementType": &#123;"typeKind": "DATE"&#125; &#125; &#125; ] &#125; &#125; * RANGE: &#123; "typeKind": "RANGE", "rangeElementType": &#123;"typeKind": "DATE"&#125; &#125; (id: StandardSqlDataType)</td>
</tr>
<tr>
    <td><CopyableCode code="routineReference" /></td>
    <td><code>object</code></td>
    <td>Id path of a routine. (id: RoutineReference)</td>
</tr>
<tr>
    <td><CopyableCode code="routineType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of routine. (ROUTINE_TYPE_UNSPECIFIED, SCALAR_FUNCTION, PROCEDURE, TABLE_VALUED_FUNCTION, AGGREGATE_FUNCTION)</td>
</tr>
<tr>
    <td><CopyableCode code="securityMode" /></td>
    <td><code>string</code></td>
    <td>Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration. (SECURITY_MODE_UNSPECIFIED, DEFINER, INVOKER)</td>
</tr>
<tr>
    <td><CopyableCode code="sparkOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Spark specific options. (id: SparkOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="strictMode" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.</td>
</tr>
</tbody>
</table>
</TabItem>
<TabItem value="list">

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><CopyableCode code="arguments" /></td>
    <td><code>array</code></td>
    <td>Optional.</td>
</tr>
<tr>
    <td><CopyableCode code="buildStatus" /></td>
    <td><code>object</code></td>
    <td>Output only. The build status of the routine. This field is only applicable to Python UDFs. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: RoutineBuildStatus)</td>
</tr>
<tr>
    <td><CopyableCode code="creationTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time when this routine was created, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="dataGovernanceType" /></td>
    <td><code>string</code></td>
    <td>Optional. If set to `DATA_MASKING`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask). (DATA_GOVERNANCE_TYPE_UNSPECIFIED, DATA_MASKING)</td>
</tr>
<tr>
    <td><CopyableCode code="definitionBody" /></td>
    <td><code>string</code></td>
    <td>Required. The body of the routine. For functions, this is the expression in the AS clause. If `language = "SQL"`, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: `CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "\n", y))` The definition_body is `concat(x, "\n", y)` (\n is not replaced with linebreak). If `language="JAVASCRIPT"`, it is the evaluated string in the AS clause. For example, for the function created with the following statement: `CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS 'return "\n";\n'` The definition_body is `return "\n";\n` Note that both \n are replaced with linebreaks. If `definition_body` references another routine, then that routine must be fully qualified with its project ID.</td>
</tr>
<tr>
    <td><CopyableCode code="description" /></td>
    <td><code>string</code></td>
    <td>Optional. The description of the routine, if defined.</td>
</tr>
<tr>
    <td><CopyableCode code="determinismLevel" /></td>
    <td><code>string</code></td>
    <td>Optional. The determinism level of the JavaScript UDF, if defined. (DETERMINISM_LEVEL_UNSPECIFIED, DETERMINISTIC, NOT_DETERMINISTIC)</td>
</tr>
<tr>
    <td><CopyableCode code="etag" /></td>
    <td><code>string</code></td>
    <td>Output only. A hash of this resource.</td>
</tr>
<tr>
    <td><CopyableCode code="externalRuntimeOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for the runtime of the external system executing the routine. This field is only applicable for Python UDFs. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: ExternalRuntimeOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="importedLibraries" /></td>
    <td><code>array</code></td>
    <td>Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.</td>
</tr>
<tr>
    <td><CopyableCode code="language" /></td>
    <td><code>string</code></td>
    <td>Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise. (LANGUAGE_UNSPECIFIED, SQL, JAVASCRIPT, PYTHON, JAVA, SCALA)</td>
</tr>
<tr>
    <td><CopyableCode code="lastModifiedTime" /></td>
    <td><code>string (int64)</code></td>
    <td>Output only. The time when this routine was last modified, in milliseconds since the epoch.</td>
</tr>
<tr>
    <td><CopyableCode code="pythonOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Options for the Python UDF. [Preview](https://cloud.google.com/products/#product-launch-stages) (id: PythonOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="remoteFunctionOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Remote function specific options. (id: RemoteFunctionOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="returnTableType" /></td>
    <td><code>object</code></td>
    <td>Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time. (id: StandardSqlTableType)</td>
</tr>
<tr>
    <td><CopyableCode code="returnType" /></td>
    <td><code>object</code></td>
    <td>The data type of a variable such as a function argument. Examples include: * INT64: `&#123;"typeKind": "INT64"&#125;` * ARRAY: &#123; "typeKind": "ARRAY", "arrayElementType": &#123;"typeKind": "STRING"&#125; &#125; * STRUCT&gt;: &#123; "typeKind": "STRUCT", "structType": &#123; "fields": [ &#123; "name": "x", "type": &#123;"typeKind": "STRING"&#125; &#125;, &#123; "name": "y", "type": &#123; "typeKind": "ARRAY", "arrayElementType": &#123;"typeKind": "DATE"&#125; &#125; &#125; ] &#125; &#125; * RANGE: &#123; "typeKind": "RANGE", "rangeElementType": &#123;"typeKind": "DATE"&#125; &#125; (id: StandardSqlDataType)</td>
</tr>
<tr>
    <td><CopyableCode code="routineReference" /></td>
    <td><code>object</code></td>
    <td>Id path of a routine. (id: RoutineReference)</td>
</tr>
<tr>
    <td><CopyableCode code="routineType" /></td>
    <td><code>string</code></td>
    <td>Required. The type of routine. (ROUTINE_TYPE_UNSPECIFIED, SCALAR_FUNCTION, PROCEDURE, TABLE_VALUED_FUNCTION, AGGREGATE_FUNCTION)</td>
</tr>
<tr>
    <td><CopyableCode code="securityMode" /></td>
    <td><code>string</code></td>
    <td>Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration. (SECURITY_MODE_UNSPECIFIED, DEFINER, INVOKER)</td>
</tr>
<tr>
    <td><CopyableCode code="sparkOptions" /></td>
    <td><code>object</code></td>
    <td>Optional. Spark specific options. (id: SparkOptions)</td>
</tr>
<tr>
    <td><CopyableCode code="strictMode" /></td>
    <td><code>boolean</code></td>
    <td>Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If `strictMode` is set to `TRUE`, the procedure body is further checked for errors such as non-existent tables or columns. The `CREATE PROCEDURE` statement fails if the body fails any of these checks. If `strictMode` is set to `FALSE`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify `strictMode=FALSE` to avoid non-existent procedure errors during validation. Default value is `TRUE`.</td>
</tr>
</tbody>
</table>
</TabItem>
</Tabs>

## Methods

The following methods are available for this resource:

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Accessible by</th>
    <th>Required Params</th>
    <th>Optional Params</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr>
    <td><a href="#get"><CopyableCode code="get" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-routine_id"><code>routine_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Gets the specified routine resource by routine ID. # IAM Permissions Requires the `bigquery.routines.get` permission on the routine.</td>
</tr>
<tr>
    <td><a href="#list"><CopyableCode code="list" /></a></td>
    <td><CopyableCode code="select" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td><a href="#parameter-filter"><code>filter</code></a>, <a href="#parameter-max_results"><code>max_results</code></a>, <a href="#parameter-page_token"><code>page_token</code></a>, <a href="#parameter-read_mask"><code>read_mask</code></a></td>
    <td>Lists all routines in the specified dataset. Requires the READER dataset role. # IAM Permissions Requires the `bigquery.routines.list` permission on the dataset.</td>
</tr>
<tr>
    <td><a href="#insert"><CopyableCode code="insert" /></a></td>
    <td><CopyableCode code="insert" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Creates a new routine in the dataset. # IAM Permissions Requires the `bigquery.routines.create` permission on the dataset.</td>
</tr>
<tr>
    <td><a href="#update"><CopyableCode code="update" /></a></td>
    <td><CopyableCode code="replace" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-routine_id"><code>routine_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Updates information in an existing routine. The update method replaces the entire Routine resource. # IAM Permissions Requires the `bigquery.routines.update` permission on the routine.</td>
</tr>
<tr>
    <td><a href="#delete"><CopyableCode code="delete" /></a></td>
    <td><CopyableCode code="delete" /></td>
    <td><a href="#parameter-dataset_id"><code>dataset_id</code></a>, <a href="#parameter-routine_id"><code>routine_id</code></a>, <a href="#parameter-projectId"><code>projectId</code></a></td>
    <td></td>
    <td>Deletes the routine specified by routineId from the dataset. # IAM Permissions Requires the `bigquery.routines.delete` permission on the routine.</td>
</tr>
</tbody>
</table>

## Parameters

Parameters can be passed in the `WHERE` clause of a query. Check the [Methods](#methods) section to see which parameters are required or optional for each operation.

<table>
<thead>
    <tr>
    <th>Name</th>
    <th>Datatype</th>
    <th>Description</th>
    </tr>
</thead>
<tbody>
<tr id="parameter-dataset_id">
    <td><CopyableCode code="dataset_id" /></td>
    <td><code>string</code></td>
    <td> (wire: datasetId)</td>
</tr>
<tr id="parameter-projectId">
    <td><CopyableCode code="projectId" /></td>
    <td><code>string</code></td>
    <td>Google Cloud project id. Resolved from the GOOGLE_PROJECT environment variable when it is set (x-stackQL-envVar); otherwise it must be supplied on every query as WHERE projectId = '&lt;project&gt;'. A WHERE value always takes precedence over the environment. (x-stackQL-envVar: GOOGLE_PROJECT)</td>
</tr>
<tr id="parameter-routine_id">
    <td><CopyableCode code="routine_id" /></td>
    <td><code>string</code></td>
    <td> (wire: routineId)</td>
</tr>
<tr id="parameter-filter">
    <td><CopyableCode code="filter" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-max_results">
    <td><CopyableCode code="max_results" /></td>
    <td><code>integer (uint32)</code></td>
    <td> (wire: maxResults)</td>
</tr>
<tr id="parameter-page_token">
    <td><CopyableCode code="page_token" /></td>
    <td><code>string</code></td>
    <td> (wire: pageToken)</td>
</tr>
<tr id="parameter-read_mask">
    <td><CopyableCode code="read_mask" /></td>
    <td><code>string (google-fieldmask)</code></td>
    <td> (wire: readMask)</td>
</tr>
</tbody>
</table>

## `SELECT` examples

<Tabs
    defaultValue="get"
    values={[
        { label: 'get', value: 'get' },
        { label: 'list', value: 'list' }
    ]}
>
<TabItem value="get">

Gets the specified routine resource by routine ID. # IAM Permissions Requires the `bigquery.routines.get` permission on the routine.

```sql
SELECT
arguments,
buildStatus,
creationTime,
dataGovernanceType,
definitionBody,
description,
determinismLevel,
etag,
externalRuntimeOptions,
importedLibraries,
language,
lastModifiedTime,
pythonOptions,
remoteFunctionOptions,
returnTableType,
returnType,
routineReference,
routineType,
securityMode,
sparkOptions,
strictMode
FROM google.bigquery.routines
WHERE dataset_id = '{{ dataset_id }}' -- required
AND routine_id = '{{ routine_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
<TabItem value="list">

Lists all routines in the specified dataset. Requires the READER dataset role. # IAM Permissions Requires the `bigquery.routines.list` permission on the dataset.

```sql
SELECT
arguments,
buildStatus,
creationTime,
dataGovernanceType,
definitionBody,
description,
determinismLevel,
etag,
externalRuntimeOptions,
importedLibraries,
language,
lastModifiedTime,
pythonOptions,
remoteFunctionOptions,
returnTableType,
returnType,
routineReference,
routineType,
securityMode,
sparkOptions,
strictMode
FROM google.bigquery.routines
WHERE dataset_id = '{{ dataset_id }}' -- required
AND projectId = '{{ projectId }}' -- required
AND filter = '{{ filter }}'
AND max_results = '{{ max_results }}'
AND page_token = '{{ page_token }}'
AND read_mask = '{{ read_mask }}'
;
```
</TabItem>
</Tabs>


## `INSERT` examples

<Tabs
    defaultValue="insert"
    values={[
        { label: 'insert', value: 'insert' },
        { label: 'Manifest', value: 'manifest' }
    ]}
>
<TabItem value="insert">

Creates a new routine in the dataset. # IAM Permissions Requires the `bigquery.routines.create` permission on the dataset.

```sql
INSERT INTO google.bigquery.routines (
data__arguments,
data__dataGovernanceType,
data__definitionBody,
data__description,
data__determinismLevel,
data__externalRuntimeOptions,
data__importedLibraries,
data__language,
data__pythonOptions,
data__remoteFunctionOptions,
data__returnTableType,
data__returnType,
data__routineReference,
data__routineType,
data__securityMode,
data__sparkOptions,
data__strictMode,
dataset_id,
projectId
)
SELECT 
'{{ arguments }}',
'{{ dataGovernanceType }}',
'{{ definitionBody }}',
'{{ description }}',
'{{ determinismLevel }}',
'{{ externalRuntimeOptions }}',
'{{ importedLibraries }}',
'{{ language }}',
'{{ pythonOptions }}',
'{{ remoteFunctionOptions }}',
'{{ returnTableType }}',
'{{ returnType }}',
'{{ routineReference }}',
'{{ routineType }}',
'{{ securityMode }}',
'{{ sparkOptions }}',
{{ strictMode }},
'{{ dataset_id }}',
'{{ projectId }}'
RETURNING
arguments,
buildStatus,
creationTime,
dataGovernanceType,
definitionBody,
description,
determinismLevel,
etag,
externalRuntimeOptions,
importedLibraries,
language,
lastModifiedTime,
pythonOptions,
remoteFunctionOptions,
returnTableType,
returnType,
routineReference,
routineType,
securityMode,
sparkOptions,
strictMode
;
```
</TabItem>
<TabItem value="manifest">

<CodeBlock language="yaml">{`# Description fields are for documentation purposes
- name: routines
  props:
    - name: dataset_id
      value: "{{ dataset_id }}"
      description: Required parameter for the routines resource.
    - name: projectId
      value: "{{ projectId }}"
      description: Required parameter for the routines resource.
    - name: arguments
      description: |
        Optional.
      value:
        - argumentKind: "{{ argumentKind }}"
          dataType:
            arrayElementType:
              arrayElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields:
                  - name: "{{ name }}"
                    type:
                      arrayElementType: "{{ arrayElementType }}"
                      rangeElementType: "{{ rangeElementType }}"
                      structType: "{{ structType }}"
                      typeKind: "{{ typeKind }}"
              typeKind: "{{ typeKind }}"
            rangeElementType:
              arrayElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields:
                  - name: "{{ name }}"
                    type:
                      arrayElementType: "{{ arrayElementType }}"
                      rangeElementType: "{{ rangeElementType }}"
                      structType: "{{ structType }}"
                      typeKind: "{{ typeKind }}"
              typeKind: "{{ typeKind }}"
            structType:
              fields:
                - name: "{{ name }}"
                  type:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
            typeKind: "{{ typeKind }}"
          isAggregate: {{ isAggregate }}
          mode: "{{ mode }}"
          name: "{{ name }}"
          tableType:
            columns:
              - name: "{{ name }}"
                type:
                  arrayElementType:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
                  rangeElementType:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
                  structType:
                    fields: "{{ fields }}"
                  typeKind: "{{ typeKind }}"
    - name: dataGovernanceType
      value: "{{ dataGovernanceType }}"
      description: |
        Optional. If set to \`DATA_MASKING\`, the function is validated and made available as a masking function. For more information, see [Create custom masking routines](https://cloud.google.com/bigquery/docs/user-defined-functions#custom-mask).
      valid_values: ['DATA_GOVERNANCE_TYPE_UNSPECIFIED', 'DATA_MASKING']
    - name: definitionBody
      value: "{{ definitionBody }}"
      description: |
        Required. The body of the routine. For functions, this is the expression in the AS clause. If \`language = "SQL"\`, it is the substring inside (but excluding) the parentheses. For example, for the function created with the following statement: \`CREATE FUNCTION JoinLines(x string, y string) as (concat(x, "n", y))\` The definition_body is \`concat(x, "n", y)\` (n is not replaced with linebreak). If \`language="JAVASCRIPT"\`, it is the evaluated string in the AS clause. For example, for the function created with the following statement: \`CREATE FUNCTION f() RETURNS STRING LANGUAGE js AS 'return "n";n'\` The definition_body is \`return "n";n\` Note that both n are replaced with linebreaks. If \`definition_body\` references another routine, then that routine must be fully qualified with its project ID.
    - name: description
      value: "{{ description }}"
      description: |
        Optional. The description of the routine, if defined.
    - name: determinismLevel
      value: "{{ determinismLevel }}"
      description: |
        Optional. The determinism level of the JavaScript UDF, if defined.
      valid_values: ['DETERMINISM_LEVEL_UNSPECIFIED', 'DETERMINISTIC', 'NOT_DETERMINISTIC']
    - name: externalRuntimeOptions
      description: |
        Optional. Options for the runtime of the external system executing the routine. This field is only applicable for Python UDFs. [Preview](https://cloud.google.com/products/#product-launch-stages)
      value:
        containerCpu: {{ containerCpu }}
        containerMemory: "{{ containerMemory }}"
        containerRequestConcurrency: "{{ containerRequestConcurrency }}"
        maxBatchingRows: "{{ maxBatchingRows }}"
        runtimeConnection: "{{ runtimeConnection }}"
        runtimeVersion: "{{ runtimeVersion }}"
        volumeMounts:
          - mountPath: "{{ mountPath }}"
            sourcePath: "{{ sourcePath }}"
    - name: importedLibraries
      value:
        - "{{ importedLibraries }}"
      description: |
        Optional. If language = "JAVASCRIPT", this field stores the path of the imported JAVASCRIPT libraries.
    - name: language
      value: "{{ language }}"
      description: |
        Optional. Defaults to "SQL" if remote_function_options field is absent, not set otherwise.
      valid_values: ['LANGUAGE_UNSPECIFIED', 'SQL', 'JAVASCRIPT', 'PYTHON', 'JAVA', 'SCALA']
    - name: pythonOptions
      description: |
        Optional. Options for the Python UDF. [Preview](https://cloud.google.com/products/#product-launch-stages)
      value:
        buildConnection: "{{ buildConnection }}"
        entryPoint: "{{ entryPoint }}"
        extraPackageRepositories:
          - "{{ extraPackageRepositories }}"
        packages:
          - "{{ packages }}"
    - name: remoteFunctionOptions
      description: |
        Optional. Remote function specific options.
      value:
        connection: "{{ connection }}"
        endpoint: "{{ endpoint }}"
        maxBatchingRows: "{{ maxBatchingRows }}"
        userDefinedContext: "{{ userDefinedContext }}"
    - name: returnTableType
      description: |
        Optional. Can be set only if routine_type = "TABLE_VALUED_FUNCTION". If absent, the return table type is inferred from definition_body at query time in each query that references this routine. If present, then the columns in the evaluated table result will be cast to match the column types specified in return table type, at query time.
      value:
        columns:
          - name: "{{ name }}"
            type:
              arrayElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields:
                  - name: "{{ name }}"
                    type:
                      arrayElementType: "{{ arrayElementType }}"
                      rangeElementType: "{{ rangeElementType }}"
                      structType: "{{ structType }}"
                      typeKind: "{{ typeKind }}"
              typeKind: "{{ typeKind }}"
    - name: returnType
      description: |
        The data type of a variable such as a function argument. Examples include: * INT64: \`{"typeKind": "INT64"}\` * ARRAY: { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "STRING"} } * STRUCT>: { "typeKind": "STRUCT", "structType": { "fields": [ { "name": "x", "type": {"typeKind": "STRING"} }, { "name": "y", "type": { "typeKind": "ARRAY", "arrayElementType": {"typeKind": "DATE"} } } ] } } * RANGE: { "typeKind": "RANGE", "rangeElementType": {"typeKind": "DATE"} }
      value:
        arrayElementType:
          arrayElementType:
            arrayElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            rangeElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            structType:
              fields:
                - name: "{{ name }}"
                  type:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
            typeKind: "{{ typeKind }}"
          rangeElementType:
            arrayElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            rangeElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            structType:
              fields:
                - name: "{{ name }}"
                  type:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
            typeKind: "{{ typeKind }}"
          structType:
            fields:
              - name: "{{ name }}"
                type:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
          typeKind: "{{ typeKind }}"
        rangeElementType:
          arrayElementType:
            arrayElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            rangeElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            structType:
              fields:
                - name: "{{ name }}"
                  type:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
            typeKind: "{{ typeKind }}"
          rangeElementType:
            arrayElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            rangeElementType:
              arrayElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              rangeElementType:
                arrayElementType: "{{ arrayElementType }}"
                rangeElementType: "{{ rangeElementType }}"
                structType: "{{ structType }}"
                typeKind: "{{ typeKind }}"
              structType:
                fields: "{{ fields }}"
              typeKind: "{{ typeKind }}"
            structType:
              fields:
                - name: "{{ name }}"
                  type:
                    arrayElementType: "{{ arrayElementType }}"
                    rangeElementType: "{{ rangeElementType }}"
                    structType: "{{ structType }}"
                    typeKind: "{{ typeKind }}"
            typeKind: "{{ typeKind }}"
          structType:
            fields:
              - name: "{{ name }}"
                type:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
          typeKind: "{{ typeKind }}"
        structType:
          fields:
            - name: "{{ name }}"
              type:
                arrayElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                rangeElementType:
                  arrayElementType: "{{ arrayElementType }}"
                  rangeElementType: "{{ rangeElementType }}"
                  structType: "{{ structType }}"
                  typeKind: "{{ typeKind }}"
                structType:
                  fields: "{{ fields }}"
                typeKind: "{{ typeKind }}"
        typeKind: "{{ typeKind }}"
    - name: routineReference
      description: |
        Id path of a routine.
      value:
        datasetId: "{{ datasetId }}"
        projectId: "{{ projectId }}"
        routineId: "{{ routineId }}"
    - name: routineType
      value: "{{ routineType }}"
      description: |
        Required. The type of routine.
      valid_values: ['ROUTINE_TYPE_UNSPECIFIED', 'SCALAR_FUNCTION', 'PROCEDURE', 'TABLE_VALUED_FUNCTION', 'AGGREGATE_FUNCTION']
    - name: securityMode
      value: "{{ securityMode }}"
      description: |
        Optional. The security mode of the routine, if defined. If not defined, the security mode is automatically determined from the routine's configuration.
      valid_values: ['SECURITY_MODE_UNSPECIFIED', 'DEFINER', 'INVOKER']
    - name: sparkOptions
      description: |
        Optional. Spark specific options.
      value:
        archiveUris:
          - "{{ archiveUris }}"
        connection: "{{ connection }}"
        containerImage: "{{ containerImage }}"
        fileUris:
          - "{{ fileUris }}"
        jarUris:
          - "{{ jarUris }}"
        mainClass: "{{ mainClass }}"
        mainFileUri: "{{ mainFileUri }}"
        properties: "{{ properties }}"
        pyFileUris:
          - "{{ pyFileUris }}"
        runtimeVersion: "{{ runtimeVersion }}"
    - name: strictMode
      value: {{ strictMode }}
      description: |
        Optional. Use this option to catch many common errors. Error checking is not exhaustive, and successfully creating a procedure doesn't guarantee that the procedure will successfully execute at runtime. If \`strictMode\` is set to \`TRUE\`, the procedure body is further checked for errors such as non-existent tables or columns. The \`CREATE PROCEDURE\` statement fails if the body fails any of these checks. If \`strictMode\` is set to \`FALSE\`, the procedure body is checked only for syntax. For procedures that invoke themselves recursively, specify \`strictMode=FALSE\` to avoid non-existent procedure errors during validation. Default value is \`TRUE\`.
`}</CodeBlock>

</TabItem>
</Tabs>


## `REPLACE` examples

<Tabs
    defaultValue="update"
    values={[
        { label: 'update', value: 'update' }
    ]}
>
<TabItem value="update">

Updates information in an existing routine. The update method replaces the entire Routine resource. # IAM Permissions Requires the `bigquery.routines.update` permission on the routine.

```sql
REPLACE google.bigquery.routines
SET 
data__arguments = '{{ arguments }}',
data__dataGovernanceType = '{{ dataGovernanceType }}',
data__definitionBody = '{{ definitionBody }}',
data__description = '{{ description }}',
data__determinismLevel = '{{ determinismLevel }}',
data__externalRuntimeOptions = '{{ externalRuntimeOptions }}',
data__importedLibraries = '{{ importedLibraries }}',
data__language = '{{ language }}',
data__pythonOptions = '{{ pythonOptions }}',
data__remoteFunctionOptions = '{{ remoteFunctionOptions }}',
data__returnTableType = '{{ returnTableType }}',
data__returnType = '{{ returnType }}',
data__routineReference = '{{ routineReference }}',
data__routineType = '{{ routineType }}',
data__securityMode = '{{ securityMode }}',
data__sparkOptions = '{{ sparkOptions }}',
data__strictMode = {{ strictMode }}
WHERE 
dataset_id = '{{ dataset_id }}' --required
AND routine_id = '{{ routine_id }}' --required
AND projectId = '{{ projectId }}' --required
RETURNING
arguments,
buildStatus,
creationTime,
dataGovernanceType,
definitionBody,
description,
determinismLevel,
etag,
externalRuntimeOptions,
importedLibraries,
language,
lastModifiedTime,
pythonOptions,
remoteFunctionOptions,
returnTableType,
returnType,
routineReference,
routineType,
securityMode,
sparkOptions,
strictMode;
```
</TabItem>
</Tabs>


## `DELETE` examples

<Tabs
    defaultValue="delete"
    values={[
        { label: 'delete', value: 'delete' }
    ]}
>
<TabItem value="delete">

Deletes the routine specified by routineId from the dataset. # IAM Permissions Requires the `bigquery.routines.delete` permission on the routine.

```sql
DELETE FROM google.bigquery.routines
WHERE dataset_id = '{{ dataset_id }}' --required
AND routine_id = '{{ routine_id }}' --required
AND projectId = '{{ projectId }}' --required
;
```
</TabItem>
</Tabs>
