--- 
title: audit_scope_reports
hide_title: false
hide_table_of_contents: false
keywords:
  - audit_scope_reports
  - auditmanager
  - google
  - infrastructure-as-code
  - configuration-as-data
  - cloud inventory
description: "Query, deploy and manage the audit_scope_reports resource in the google auditmanager service using SQL"
custom_edit_url: null
image: /img/stackql-google-provider-featured-image.png
---

import CopyableCode from '@site/src/components/CopyableCode/CopyableCode';
import CodeBlock from '@theme/CodeBlock';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Creates, updates, deletes, gets or lists an <code>audit_scope_reports</code> resource.

## Overview
<table><tbody>
<tr><td><b>Name</b></td><td><CopyableCode code="audit_scope_reports" /></td></tr>
<tr><td><b>Type</b></td><td>Resource</td></tr>
<tr><td><b>Id</b></td><td><CopyableCode code="google.auditmanager.audit_scope_reports" /></td></tr>
</tbody></table>

## Fields

The following fields are returned by `SELECT` queries:

`SELECT` not supported for this resource, use `SHOW METHODS` to view available operations for the resource.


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
    <td><a href="#folders_locations_audit_scope_reports_generate"><CopyableCode code="folders_locations_audit_scope_reports_generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-foldersId"><code>foldersId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.</td>
</tr>
<tr>
    <td><a href="#generate"><CopyableCode code="generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-projectsId"><code>projectsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.</td>
</tr>
<tr>
    <td><a href="#organizations_locations_audit_scope_reports_generate"><CopyableCode code="organizations_locations_audit_scope_reports_generate" /></a></td>
    <td><CopyableCode code="exec" /></td>
    <td><a href="#parameter-organizationsId"><code>organizationsId</code></a>, <a href="#parameter-locationsId"><code>locationsId</code></a></td>
    <td></td>
    <td>Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.</td>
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
<tr id="parameter-foldersId">
    <td><CopyableCode code="foldersId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-locationsId">
    <td><CopyableCode code="locationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-organizationsId">
    <td><CopyableCode code="organizationsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
<tr id="parameter-projectsId">
    <td><CopyableCode code="projectsId" /></td>
    <td><code>string</code></td>
    <td></td>
</tr>
</tbody>
</table>

## Lifecycle Methods

EXEC variables use wire (API) names.

<Tabs
    defaultValue="folders_locations_audit_scope_reports_generate"
    values={[
        { label: 'folders_locations_audit_scope_reports_generate', value: 'folders_locations_audit_scope_reports_generate' },
        { label: 'generate', value: 'generate' },
        { label: 'organizations_locations_audit_scope_reports_generate', value: 'organizations_locations_audit_scope_reports_generate' }
    ]}
>
<TabItem value="folders_locations_audit_scope_reports_generate">

Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.

```sql
EXEC google.auditmanager.audit_scope_reports.folders_locations_audit_scope_reports_generate 
@foldersId='{{ foldersId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="generate">

Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.

```sql
EXEC google.auditmanager.audit_scope_reports.generate 
@projectsId='{{ projectsId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
<TabItem value="organizations_locations_audit_scope_reports_generate">

Generates an audit scope report for the given standard. The report includes the following: * The technical attributes and constraints that Audit Manager uses to verify your compliance with a framework. * A list of Google Cloud services and resources that are within the scope of the framework.

```sql
EXEC google.auditmanager.audit_scope_reports.organizations_locations_audit_scope_reports_generate 
@organizationsId='{{ organizationsId }}' --required, 
@locationsId='{{ locationsId }}' --required 
@@json=
'{
"complianceFramework": "{{ complianceFramework }}", 
"complianceStandard": "{{ complianceStandard }}", 
"parameterOverrides": "{{ parameterOverrides }}", 
"reportFormat": "{{ reportFormat }}", 
"validateOnly": {{ validateOnly }}
}'
;
```
</TabItem>
</Tabs>
